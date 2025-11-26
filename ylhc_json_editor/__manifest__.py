# -*- coding: utf-8 -*-
{
    'name': 'JSON Editor',
    'version': '18.0.1.0.0',
    'summary': 'Generic JSON Editor Widget for Odoo Forms',
    'description': """
        A generic JSON editor widget that can be used in Odoo forms.
        The schema is configurable and can be passed from the backend,
        making it flexible for various JSON editing needs.
        
        Features:
        - Generic JSON schema-based editor
        - Bootstrap 4 theme integration
        - Color picker support
        - Collapsible sections
        - Configurable schema from backend
    """,
    'category': 'Tools',
    'author': 'YLHC Technology, co., ltd.',
    'website': 'https://www.ylhctec.com',
    'live_test_url': 'https://www.bilibili.com/video/BV1Jm8HzREmQ/',
    'license': 'LGPL-3',
    'price': 199,
    'currency': 'USD',
    'images': [
        'static/description/banner.png',
    ],
    'depends': [
        'base',
        'web'
    ],
    'data': [],
    'assets': {
        'web.assets_backend': [
            'ylhc_json_editor/static/src/js/ylhc_json_editor.js',
            'ylhc_json_editor/static/src/scss/ylhc_json_editor.scss',
        ],
    },
    'installable': True,
    'auto_install': False,
    'application': False,
}
