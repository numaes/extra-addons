import {registry} from "@web/core/registry";

/**
 * Opens the reconciliation screen from the accounting dashboard, matches the
 * bank statement line with the invoice it pays and reconciles it.
 */
registry.category("web_tour.tours").add("account_reconcile_oca_tour", {
    steps: () => [
        {
            content: "Open the reconciliation screen from the bank journal card",
            trigger:
                ".o_kanban_record:contains(Tour Bank) button:contains(Reconcile)",
            run: "click",
        },
        {
            content: "The statement line is selected and its global balance shown",
            trigger:
                ".o_account_reconcile_oca .o_kanban_record_reconcile_oca_selected:contains(TOUR PAYMENT)",
        },
        {
            content: "The journal balance is displayed above the lines",
            trigger: ".o_account_reconcile_oca_selector:contains(Global Balance)",
        },
        {
            content: "The suspense line is proposed in the reconcile data",
            trigger:
                ".o_account_reconcile_oca_info .o_reconcile_widget_table .o_reconcile_widget_line.suspense",
        },
        {
            content: "Pick the invoice among the open journal items",
            trigger:
                ".o_account_reconcile_oca_info .o_list_renderer .o_data_row:contains(Tour Customer) td[name=partner_id]",
            run: "click",
        },
        {
            content: "The invoice is added as a counterpart",
            trigger:
                ".o_account_reconcile_oca_info .o_reconcile_widget_table .o_reconcile_widget_line.other:contains(Tour Customer)",
        },
        {
            content: "The selected journal item is highlighted",
            trigger:
                ".o_account_reconcile_oca_info .o_data_row.o_field_account_reconcile_oca_move_line_selected",
        },
        {
            content: "Reconcile the statement line",
            trigger:
                ".o_account_reconcile_oca_info .o_form_view button[name=reconcile_bank_line]:not(.disabled)",
            run: "click",
        },
        {
            content: "The reconciled line leaves the list of lines to reconcile",
            trigger:
                ".o_account_reconcile_oca:not(:has(.o_kanban_record:contains(TOUR PAYMENT))):contains(Nothing to reconcile)",
        },
    ],
});
