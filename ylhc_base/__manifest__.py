{
    'name': 'Base For Editor',
    'summary': """

        ylhc base for ylhctec dashboard editor and report editor
    """,
    'description': """
        ylhc base for odoo
    """,
    'author': 'YLHC Technology, co., ltd.',
    'website': 'https://www.ylhctec.com',
    'category': 'apps/ylhctec',
    'version': '18.0.0.6',
    'images': [
        'static/description/banner.jpg',
    ],
    'price': 0,
    'currency': 'USD',
    'license': 'OPL-1',
    'depends': [
        'base',
        'web',
    ],
    'data': [
    ],
    'pre_init_hook': 'pre_init_hook',
    'assets': {
        'web.assets_backend': [
            'ylhc_base/static/css/layout.scss',
            'ylhc_base/static/libs/css/grapes.min.css',
            'ylhc_base/static/libs/grapes.min.js',
            'ylhc_base/static/libs/style-border-image/index.js',
            'ylhc_base/static/libs/grapesjs-blocks-bootstrap-5/grapesjs-blocks-bootstrap-5.min.js',
            'ylhc_base/static/libs/grapesjs-parser-postcss.js',
            'ylhc_base/static/libs/grapesjs-style-gradient.js',
            'ylhc_base/static/libs/style-bg/index.js',
            'ylhc_base/static/libs/grapesjs-blocks-basic.js',
            'ylhc_base/static/libs/grapesjs-style-filter.js',
            'ylhc_base/static/libs/grapesjs-tabs.min.js',
            'ylhc_base/static/libs/grapick.min.css',
            'ylhc_base/static/libs/panzoom/panzoom.min.js',
        ],
    },
    'external_dependencies': {
        'python': [
            'odoo_extra_depends',
        ],
    },
}