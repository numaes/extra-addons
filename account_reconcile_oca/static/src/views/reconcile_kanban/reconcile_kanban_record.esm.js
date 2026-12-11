import {t, useProps} from "@odoo/owl";
import {KanbanRecord, kanbanRecordProps} from "@web/views/kanban/kanban_record";

export class ReconcileKanbanRecord extends KanbanRecord {
    props = useProps({
        ...kanbanRecordProps,
        selectedRecordId: t.any().optional(),
    });

    getCardClasses() {
        let result = super.getCardClasses();
        if (this.props.selectedRecordId === this.props.record.resId) {
            result += " o_kanban_record_reconcile_oca_selected";
        }
        return result;
    }
}
