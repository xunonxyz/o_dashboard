# -*- coding: utf-8 -*-
{
    'name': "ylhc_components",

    'summary': """
        ylhc components for odoo
    """,

    'description': """
        ylhc owl components for odoo
    """,

    'author': "YLHC Technology, co., ltd.",
    'website': "https://www.ylhctec.com",

    'category': 'ylhctec',
    'version': '18.0.0.1',
    'price': 1,
    'currency': 'USD',
    'license': 'OPL-1',
    'images': ['static/description/banner.png'],

    'depends': ['base', 'web'],

    'data': [],

    'assets': {
        'web.assets_backend': [
            'ylhc_components/static/src/simple_table/*',
        ],
    },
}

