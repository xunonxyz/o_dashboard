
# -*- coding: utf-8 -*-

from odoo import models, fields, api
# unzip the file and get the dashboard.json
import base64
import json
import zipfile
import io
import os
import shutil
import tempfile



import ylhc_dashboard_base
YlhcDashboardImportWizard = ylhc_dashboard_base.load_ylhc_dashboard_import_wizard_cls_0(locals())
