# -*- coding: utf-8 -*-

from odoo import models, fields, api, exceptions, _
import uuid
import re
import os
from odoo.tools.misc import file_open, file_path
try:
    import sass as libsass
except ImportError:
    libsass = None



import ylhc_dashboard_base_base
YlhcClasses = ylhc_dashboard_base_base.load_ylhc_classes_cls_1(locals())
