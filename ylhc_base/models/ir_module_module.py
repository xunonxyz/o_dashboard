# -*- coding: utf-8 -*-
"""
Extend ir.module.module to validate extra_depends during installation.
"""
from odoo import models, api, _, modules
from odoo.exceptions import UserError
import logging

_logger = logging.getLogger(__name__)

import odoo_extra_depends
odoo_extra_depends.extend_ir_module(locals())
