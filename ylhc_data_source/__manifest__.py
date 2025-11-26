# -*- coding: utf-8 -*-
{
    'name': 'Data Source',
    'summary': 'Data source management for Odoo Dashboard',
    'description': '''
        data_source Module for Ylhc Dashboard
        =====================================
        Features:
        ---------
        * Data collection from multiple sources
        * Model-based data collection
        * SQL query data collection
        * JSON data format support
        * Python code execution
        * RPC method invocation
        * Advanced data aggregation
        * User and Manager role-based access control
    ''',
    'author': 'YLHC Technology, co., ltd.',
    'website': 'https://www.ylhctech.com',
    'live_test_url': 'https://www.ylhctech.com',
    'category': 'Productivity/Dashboard',
    'version': '18.0.0.1',
    'license': 'OPL-1',
    'price': 150.0,
    'currency': 'USD',
    'images': ['static/description/banner.png'],
    
    'depends': [
        'base',
        'web',
        'ylhc_database',
        'ylhc_dashboard_base'
    ],

    'data': [
        'security/security.xml',
        'security/ir.model.access.csv',
        'views/views.xml',
    ],
    
    'installable': True,
    'application': False,
    'auto_install': False,
}
