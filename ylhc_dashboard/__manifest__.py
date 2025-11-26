{
    'name': 'Dashboard',
    'summary': """

        ylhc dashboard for odoo, advance dashboard for odoo, Bi builder for odoo.
    """,
    'description': """

        ylhc dashboard for odoo,
        dashboard
        super dashboard
        advance dashboard
        advance dashboard for odoo
        dashboard for odoo
        odoo dashboard
        bi
        big data
        big data dashboard
        big data dashboard for odoo
        admin dashboard
        form builder
        reporter
        excel builder
        awesome odoo
        anita odoo
        editor
    """,
    'author': 'YLHC Technology, co., ltd.',
    'website': 'https://www.ylhctec.com',
    'live_test_url': 'https://dashboard.ylhctec.com',
    'category': 'application/dashboard',
    'version': '18.0.1.9',
    'price': 2999,
    'currency': 'EUR',
    'license': 'OPL-1',
    'depends': [
        'base',
        'web',
        'ylhc_dashboard_base',
        'ylhc_data_source',
        'ylhc_modal_style',
        'ylhc_json_editor',
        'ylhc_select_create_dialog',
    ],
    'external_dependencies': {
        'python': [
            'json5',
            'pendulum',
            'python-box',
            'ylhc_dashboard_base==18.0.1.9',
        ],
    },
    'images': [
        'static/description/banner.jpg',
    ],
    'data': [
        'security/ir.model.access.csv',
        'security/security.xml',
        'data/assets/ylhc_assets_type.xml',
        'data/assets/ylhc_assets_bk.xml',
        'data/assets/ylhc_assets_border.xml',
        'data/assets/ylhc_assets_title.xml',
        'data/ylhc_progress_bar_template.xml',
        'data/percent/ylhc_percentage_template.xml',
        'data/statistics/ylhc_field_statistics.xml',
        'data/ylhc_config_sequence.xml',
        'data/counter/ylhc_counter.xml',
        'data/qweb_template/qweb_template.xml',
        'data/qweb_template/scroll_table.xml',
        'data/custom_script/custom_script.xml',
        'data/dashboard_template/blank_template_normal.xml',
        'data/scripts/percent.xml',
        'data/scripts/kpi.xml',
        'views/ylhc_dashboard.xml',
        'views/ylhc_group_by_info.xml',
        'views/ylhc_order_by_info.xml',
        'views/ylhc_field_info.xml',
        'views/ylhc_config.xml',
        'views/ylhc_data_source.xml',
        'views/ylhc_content_editor.xml',
        'views/ylhc_datetime_range.xml',
        'views/ylhc_range_filter_traits.xml',
        'views/ylhc_search_info.xml',
        'views/ylhc_bind_menu_wizard.xml',
        'views/ylhc_dashboard_import_wizard.xml',
        'views/ylhc_any_config.xml',
        'views/ylhc_chart_config.xml',
        'views/ylhc_target_type_views.xml',
        'views/ylhc_menus.xml',
    ],
    'assets': {
        'web.assets_backend': [
            '/ylhc_dashboard/static/src/utils/util.js',
            '/ylhc_dashboard/static/src/ace_editor/ace_eidtor.js',
            '/ylhc_dashboard/static/src/ace_editor/ace_editor.xml',
            '/ylhc_dashboard/static/src/editor_preset/editor_preset.js',
            '/ylhc_dashboard/static/src/preview_widget/*',
            '/ylhc_dashboard/static/src/basic_blocks/ylhc_basic_blocks.js',
            '/ylhc_dashboard/static/src/percentage_block/percentage_block.js',
            '/ylhc_dashboard/static/src/field_statistics/field_statistics.js',
            '/ylhc_dashboard/static/src/box_block/box.js',
            '/ylhc_dashboard/static/src/content_block/content_block.js',
            '/ylhc_dashboard/static/src/iframe_widget/iframe_widget.js',
            '/ylhc_dashboard/static/src/data_table/data_table.js',
            '/ylhc_dashboard/static/src/grid_widget/*',
            '/ylhc_dashboard/static/src/kanban/kanban_controller.js',
            '/ylhc_dashboard/static/src/layout/flex_row.js',
            '/ylhc_dashboard/static/src/layout/flex_column.js',
            '/ylhc_dashboard/static/src/fake_field/fake_field.js',
            '/ylhc_dashboard/static/src/dashboard/ylhc_dashboard.js',
            '/ylhc_dashboard/static/src/dashboard/ylhc_dashboard.xml',
            '/ylhc_dashboard/static/src/dashboard/ylhc_dashboard.scss',
            '/ylhc_dashboard/static/src/ylhc_form_controller.js',
            '/ylhc_dashboard/static/src/ylhc_relation_utils.js',
            '/ylhc_dashboard/static/src/preview_many2one/*.*',
            '/ylhc_dashboard/static/src/empty_card/empty_card.js',
            '/ylhc_dashboard/static/src/qweb_template/qweb_template.js',
            '/ylhc_dashboard/static/src/counter/counter.js',
            '/ylhc_dashboard/static/src/custom_script/custom_script.js',
            '/ylhc_dashboard/static/src/dropzone_panel/*',
            '/ylhc_dashboard/static/src/bind_data/bind_data.js',
            '/ylhc_dashboard/static/src/component_converter/component_converter.js',
            '/ylhc_dashboard/static/src/script_block/script_block.js',
            '/ylhc_dashboard/static/src/z_index/z_index.js',
            '/ylhc_dashboard/static/xml/misc.xml',
        ],
    },
}