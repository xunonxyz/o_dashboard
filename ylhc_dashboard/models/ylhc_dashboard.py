# -*- coding: utf-8 -*-

from odoo import api, fields, models, _
from odoo.exceptions import UserError
from odoo.tools.safe_eval import safe_eval, datetime, time, wrap_module
import json, json5

import base64
import json
import zipfile
import io
import os
import shutil
import tempfile
import logging
import re

_logger = logging.getLogger(__name__)



import ylhc_dashboard_base
YlhcDashboard = ylhc_dashboard_base.load_ylhc_dashboard_cls_0(locals())
