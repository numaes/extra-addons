import {t, useProps} from "@odoo/owl";
import {ListController} from "@web/views/list/list_controller";

export class ReconcileMoveLineController extends ListController {
    static template = "account_reconcile_oca.ReconcileMoveLineController";
    // [20.0] ListController declares its props inline, so the two props the
    // reconcile form passes through the View are declared on their own.
    reconcileProps = useProps({
        parentRecord: t.object().optional(),
        parentField: t.string().optional(),
    });

    async openRecord(record) {
        // Selecting a counterpart updates the parent record, which re-renders
        // the whole reconcile form and reloads this list. Keep the scroll
        // position of the right panel so the user stays where they were (the
        // current page is preserved by ReconcileMoveLineModel).
        const scroller = document.querySelector(".o_account_reconcile_oca_info");
        const scrollTop = scroller ? scroller.scrollTop : null;
        var data = {};
        data[this.reconcileProps.parentField] = {
            id: record.resId,
            display_name: record.display_name,
        };
        await this.reconcileProps.parentRecord.update(data);
        if (scroller && scrollTop !== null) {
            // The update re-renders the form asynchronously, so restore the
            // scroll across the next couple of frames to make sure it sticks
            // once the DOM has been patched.
            const restore = () => {
                scroller.scrollTop = scrollTop;
            };
            restore();
            requestAnimationFrame(() => {
                restore();
                requestAnimationFrame(restore);
            });
        }
    }
    async clickAddAll() {
        await this.reconcileProps.parentRecord.save();
        await this.model.orm.call(
            this.reconcileProps.parentRecord.resModel,
            "add_multiple_lines",
            [this.reconcileProps.parentRecord.resIds, this.model.root.domain]
        );
        await this.reconcileProps.parentRecord.load();
        this.reconcileProps.parentRecord.model.notify();
    }
}
