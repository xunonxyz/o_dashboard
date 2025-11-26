# -*- coding: utf-8 -*-
{
    'name': "Modal Style",

    'summary': """
        Modal Style
    """,

    'description': """
        Custom modal style for Odoo
    """,

    'author': "YLHC Technology, co., ltd.",
    'website': "https://www.ylhctec.com",

    'category': 'apps/dialog',
    'version': '18.0.0.6',
    'price': 20,
    'currency': 'EUR',
    'images': ['static/description/banner.png'],
    'license': 'OPL-1',
    'depends': ['base', 'web'],

    'data': [],

    'assets': {
        'web.assets_backend': [
            'ylhc_modal_style/static/src/modal_style.js',
            'ylhc_modal_style/static/src/modal_style.xml',
        ]
    }
}

