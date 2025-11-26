# -*- coding: utf-8 -*-
{
    'name': "ylhc_tempalte_widget",

    'summary': "tempalte widget for odoo",

    'description': """
        template widget for odoo
    """,

    "author": "YLHC Technology, co., ltd.",
    'website': "https://www.ylhctec.com",

    'category': 'Apps/list',
    'version': '18.0.0.1',
    'price': 5.0,
    'currency': 'USD',

    'depends': ['base', 'web'],
    'images': ['static/description/description.png'],
    'license': 'OPL-1',

    'data': [],
    'assets': {
        'web.assets_backend': [
            'ylhc_template_widget/static/src/template_widget.js',
            'ylhc_template_widget/static/src/list_arch_parser_patch.js',
        ]
    }
}

