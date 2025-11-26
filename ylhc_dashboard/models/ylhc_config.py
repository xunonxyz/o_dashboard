# -*- coding: utf-8 -*-

from odoo import models, fields, _, api, tools, exceptions
import logging
import requests
import uuid
import json

_logger = logging.getLogger(__name__)



import ylhc_dashboard_base
YlhcDashboardConfig = ylhc_dashboard_base.load_ylhc_dashboard_config_cls_1(locals())



import ylhc_dashboard_base
YlhcDataSource = ylhc_dashboard_base.load_ylhc_data_source_cls_0(locals())
