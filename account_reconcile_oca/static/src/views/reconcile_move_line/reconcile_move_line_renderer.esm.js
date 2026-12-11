import {t, useProps} from "@odoo/owl";
import {ListRenderer, listRendererProps} from "@web/views/list/list_renderer";

export class ReconcileMoveLineRenderer extends ListRenderer {
    props = useProps({
        ...listRendererProps,
        parentRecord: t.object().optional(),
        parentField: t.string().optional(),
    });

    getRowClass(record) {
        let classes = super.getRowClass(record);
        const counterparts =
            this.props.parentRecord?.data.reconcile_data_info?.counterparts || [];
        if (counterparts.includes(record.resId)) {
            classes += " o_field_account_reconcile_oca_move_line_selected table-info";
        }
        return classes;
    }
}
