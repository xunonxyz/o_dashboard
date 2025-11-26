# -*- coding: utf-8 -*-

import re
from odoo import models, fields, api, tools
from odoo.exceptions import UserError
from odoo.tools import (
    config, consteq, file_path, get_lang, json_default, parse_version, profiler, unique, exception_to_unicode)
import json

import ylhc_dashboard_base
YlhcDashboardAnyConfig = ylhc_dashboard_base.load_ylhc_dashboard_any_config_cls_0(locals())
