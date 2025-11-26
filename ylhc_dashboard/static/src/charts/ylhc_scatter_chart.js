(function (_0x33448a, _0x205e11) {
    var _0x268b59 = a0_0x473d, _0x40dd18 = _0x33448a();
    while (!![]) {
        try {
            var _0x2cce65 = parseInt(_0x268b59(0x1d1)) / 0x1 * (parseInt(_0x268b59(0x1d0)) / 0x2) + -parseInt(_0x268b59(0x1ce)) / 0x3 * (-parseInt(_0x268b59(0x1d8)) / 0x4) + parseInt(_0x268b59(0x1d2)) / 0x5 * (-parseInt(_0x268b59(0x1d4)) / 0x6) + -parseInt(_0x268b59(0x1cd)) / 0x7 * (parseInt(_0x268b59(0x1cf)) / 0x8) + parseInt(_0x268b59(0x1d7)) / 0x9 * (-parseInt(_0x268b59(0x1d5)) / 0xa) + parseInt(_0x268b59(0x1d6)) / 0xb + -parseInt(_0x268b59(0x1d3)) / 0xc;
            if (_0x2cce65 === _0x205e11)
                break;
            else
                _0x40dd18['push'](_0x40dd18['shift']());
        } catch (_0x260103) {
            _0x40dd18['push'](_0x40dd18['shift']());
        }
    }
}(a0_0x1c8a, 0x6b4cb));
var a0_0x2714eb = a0_0x1cbf;
(function (_0x4a4e35, _0x7a59a2) {
    var _0x2514af = a0_0x1cbf, _0x52ce29 = _0x4a4e35();
    while (!![]) {
        try {
            var _0x5ad396 = parseInt(_0x2514af(0x157)) / 0x1 + parseInt(_0x2514af(0x158)) / 0x2 + parseInt(_0x2514af(0x152)) / 0x3 + parseInt(_0x2514af(0x156)) / 0x4 + parseInt(_0x2514af(0x159)) / 0x5 + parseInt(_0x2514af(0x15a)) / 0x6 + parseInt(_0x2514af(0x154)) / 0x7 * (-parseInt(_0x2514af(0x155)) / 0x8);
            if (_0x5ad396 === _0x7a59a2)
                break;
            else
                _0x52ce29['push'](_0x52ce29['shift']());
        } catch (_0x3ea63e) {
            _0x52ce29['push'](_0x52ce29['shift']());
        }
    }
}(a0_0x1d48, 0x27f98));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x1d48() {
    var _0x234cd1 = [
        'contains',
        'scatter_chart_svg',
        '704997IimxFo',
        'classList',
        '35JVbitu',
        '927104SOWEuK',
        '739952tCRnVW',
        '138397vweFNs',
        '26010jwYOgJ',
        '593960xkgmLA',
        '317970ldofel'
    ];
    return a0_0x1d48 = function () {
        return _0x234cd1;
    }, a0_0x1d48();
}
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
function a0_0x473d(_0x1c3990, _0x497c3f) {
    var _0x1c8a0f = a0_0x1c8a();
    return a0_0x473d = function (_0x473d22, _0x4ef85b) {
        _0x473d22 = _0x473d22 - 0x1cd;
        var _0x4d5c66 = _0x1c8a0f[_0x473d22];
        return _0x4d5c66;
    }, a0_0x473d(_0x1c3990, _0x497c3f);
}
function a0_0x1cbf(_0x59839e, _0x450be3) {
    var _0x25dc57 = a0_0x1d48();
    return a0_0x1cbf = function (_0x1600a1, _0x144144) {
        _0x1600a1 = _0x1600a1 - 0x152;
        var _0x3d7be4 = _0x25dc57[_0x1600a1];
        return _0x3d7be4;
    }, a0_0x1cbf(_0x59839e, _0x450be3);
}
function a0_0x1c8a() {
    var _0x3bc85d = [
        '5331372qRBfah',
        '6cfaFbs',
        '4656050KhjQBG',
        '5831353QtPvaz',
        '9oNuRRS',
        '44Djwibi',
        '7veJaMk',
        '198345VDMFnH',
        '1529672uvbVxn',
        '46JOYXYQ',
        '24863SBJhQD',
        '1443215rRggDm'
    ];
    a0_0x1c8a = function () {
        return _0x3bc85d;
    };
    return a0_0x1c8a();
}
import { _t } from '@web/core/l10n/translation';
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
BlockRegistry['add']('scatter', builder({
    'name': _t('Scatter Chart'),
    'chart_type': 'scatter_chart',
    'render': render_block(_t('Scatter Chart'), icons[a0_0x2714eb(0x15c)]),
    'default_option': {
        'xAxis': {
            'data': [
                _t('Sun'),
                _t('Mon'),
                _t('Tue'),
                _t('Wed'),
                _t('Thu'),
                _t('Fri'),
                _t('Sat')
            ]
        },
        'yAxis': {},
        'series': [{
                'type': 'scatter',
                'data': [
                    0xdc,
                    0xb6,
                    0xbf,
                    0xea,
                    0x122,
                    0x14a,
                    0x136
                ]
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'scatter_chart' },
    'category': _t('Charts'),
    'isComponent'(_0x322a65) {
        var _0x2584b1 = a0_0x2714eb;
        if (_0x322a65[_0x2584b1(0x153)] && _0x322a65[_0x2584b1(0x153)][_0x2584b1(0x15b)]('scatter_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_scatter',
    'main_category': 'chart',
    'block_category': 'scatter chart',
    'search_sensitive': !![],
    'enable_drill_down': !![]
}));