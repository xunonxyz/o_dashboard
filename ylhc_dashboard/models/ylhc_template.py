# -*- coding: utf-8 -*-

from odoo import models, fields, api, _


class DashboardTemplate(models.Model):
    '''
    Dashboard Template, This is different from ylhc_dashboard_template
    '''
    _inherit = 'ylhc_dashboard.template'
    _description = 'Dashboard Template'

    def view_template(self):
        """
        Returns the view template
        """
        return {
            'name': _('Dashboard'),
            'type': 'ir.actions.act_window',
            'res_model': 'ylhc_dashboard.template',
            'view_mode': 'form',
            'views': [(False, 'form')],
            'view_id': False,
            'target': 'new',
            'context': {
                'default_template_id': self.id,
                'show_search_panel': True,
            },
        }


