# -*- coding: utf-8 -*-
{
    'name':
        "ylhc_sub_form",
    'summary':
        """
        ylhc sub form for odoo
    """,
    'description':
        """
        ylhctec sub form for odoo
    """,
    'author':
        "ylhctec",
    'website':
        "https://www.ylhctec.com",
    'category':
        "apps/sub_form",
    'version':
        '18.0.0.5',
    'depends': ['base', 'web'],
    'data': [],
    'price': 199,
    'license': 'OPL-1',
    'images': ['static/description/banner.png'],

    'assets': {
        'web.assets_backend': [
            'ylhc_sub_form/static/src/ylhc_sub_form.js',
            'ylhc_sub_form/static/src/ylhc_sub_form.xml',
            'ylhc_sub_form/static/src/ylhc_form_controller.js',
            'ylhc_sub_form/static/src/ylhc_view.js'
        ],
    }
}
