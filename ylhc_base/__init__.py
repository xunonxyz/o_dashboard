# -*- coding: utf-8 -*-
from . import models
from odoo.http import request
from odoo import api, fields, models, modules, tools, _, modules
from odoo.modules import loading
import odoo

installed = None

import odoo_extra_depends
pre_init_hook = odoo_extra_depends.check_and_install(locals())
