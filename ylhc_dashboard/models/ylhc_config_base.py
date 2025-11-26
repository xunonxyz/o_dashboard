
# -*- coding: utf-8 -*-

from odoo import models, fields, api, exceptions
from . import ylhc_utils
import json



import ylhc_dashboard_base
YlhcDashboardConfigBase = ylhc_dashboard_base.load_ylhc_dashboard_config_base_cls_0(locals())

    # @api.depends('supported_result_type_ids')
    # def _compute_result_type_domain_ids(self):
    #     for record in self:
    #         if record.supported_result_type_ids:
    #             record.result_type_domain_ids = record.supported_result_type_ids.ids
    #         else:
    #             record.result_type_domain_ids = self._get_result_types()
