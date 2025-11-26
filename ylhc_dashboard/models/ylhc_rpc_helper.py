# -*- coding: utf-8 -*-


import xmlrpc.client
import logging
import ssl

_logger = logging.getLogger(__name__)

instance = None


import ylhc_dashboard_base
YlhcRPCHelper = ylhc_dashboard_base.load_ylhc_r_p_c_helper_cls_2(locals())


# Utility functions for easy access

import ylhc_dashboard_base
get_rpc_helper = ylhc_dashboard_base.load_get_rpc_helper_fn_1(locals())


import ylhc_dashboard_base
test_rpc_connection = ylhc_dashboard_base.load_test_rpc_connection_fn_0(locals())
