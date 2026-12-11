# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).
from odoo.tests import tagged

from odoo.addons.account.tests.common import AccountTestInvoicingHttpCommon


@tagged("post_install", "-at_install")
class TestAccountReconcileOcaTour(AccountTestInvoicingHttpCommon):
    def test_reconcile_statement_line_with_invoice(self):
        bank_journal = self.env["account.journal"].create(
            {"name": "Tour Bank", "type": "bank", "code": "TOURB"}
        )
        partner = self.env["res.partner"].create({"name": "Tour Customer"})
        invoice = self.init_invoice(
            "out_invoice",
            partner=partner,
            amounts=[420.0],
            taxes=[],
            invoice_date="2026-01-10",
            post=True,
        )
        st_line = self.env["account.bank.statement.line"].create(
            {
                "journal_id": bank_journal.id,
                "date": "2026-01-20",
                "amount": 420.0,
                "partner_id": partner.id,
                "payment_ref": "TOUR PAYMENT",
            }
        )
        self.assertFalse(st_line.is_reconciled)

        self.start_tour(
            "/odoo/action-account.open_account_journal_dashboard_kanban",
            "account_reconcile_oca_tour",
            login=self.env.user.login,
        )

        self.assertTrue(st_line.is_reconciled)
        self.assertIn(invoice.payment_state, ("paid", "in_payment"))
