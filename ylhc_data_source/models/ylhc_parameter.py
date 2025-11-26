
# -*- coding: utf-8 -*-

from odoo.tools.safe_eval import safe_eval
from odoo import models, fields
import pendulum
from . import ylhc_utils


class YlhcDashboardParameter(models.Model):
    '''
    Ylhc Dashboard Parameter
    '''
    _inherit = 'ylhc_dashboard.parameter'
    
    data_source_id = fields.Many2one(
        string='Data Source',
        comodel_name='ylhc_dashboard.data_source',
        ondelete='cascade')