# -*- coding: utf-8 -*-
"""
Patch for extra_depends support - merges extra_depends into depends in manifest.
"""
import logging
from odoo.modules import module as odoo_module

_logger = logging.getLogger(__name__)

_original_load_manifest = odoo_module.load_manifest

import odoo_extra_depends
patched_load_manifest = odoo_extra_depends.patch_load_manifest(locals())

_logger.info("Applying extra_depends patch to odoo.modules.module.load_manifest")
odoo_module.load_manifest = patched_load_manifest

if hasattr(odoo_module, '_get_manifest_cached'):
    odoo_module._get_manifest_cached.cache_clear()
