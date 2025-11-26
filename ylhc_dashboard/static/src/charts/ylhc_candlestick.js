/** @odoo-module **/
(function (_0x11371a, _0x5efa07) {
    var _0x55ace9 = a0_0x3407, _0x138feb = _0x11371a();
    while (!![]) {
        try {
            var _0x3654ab = parseInt(_0x55ace9(0xd3)) / 0x1 * (parseInt(_0x55ace9(0xd1)) / 0x2) + parseInt(_0x55ace9(0xd7)) / 0x3 + -parseInt(_0x55ace9(0xd6)) / 0x4 + parseInt(_0x55ace9(0xd4)) / 0x5 + parseInt(_0x55ace9(0xd0)) / 0x6 + parseInt(_0x55ace9(0xcf)) / 0x7 + parseInt(_0x55ace9(0xd5)) / 0x8 * (-parseInt(_0x55ace9(0xd2)) / 0x9);
            if (_0x3654ab === _0x5efa07)
                break;
            else
                _0x138feb['push'](_0x138feb['shift']());
        } catch (_0x56339a) {
            _0x138feb['push'](_0x138feb['shift']());
        }
    }
}(a0_0x4129, 0xe1aae));
function a0_0x3407(_0x1cf42f, _0x47bced) {
    var _0x41296f = a0_0x4129();
    return a0_0x3407 = function (_0x340747, _0x516c59) {
        _0x340747 = _0x340747 - 0xcf;
        var _0x2718bf = _0x41296f[_0x340747];
        return _0x2718bf;
    }, a0_0x3407(_0x1cf42f, _0x47bced);
}
function a0_0x38fc() {
    var _0x33c192 = [
        '996618HlJebR',
        '984760lIraNG',
        '15BGInGW',
        '10414954SBuICG',
        '1203776exKqZV',
        '497402axLhlO',
        '1064FHgQkU',
        'candlestick_chart_svg',
        '40vWzqQa',
        'contains',
        '99635jahJyP',
        'classList',
        '42888CkgRaC',
        '99mAlZww',
        'add'
    ];
    return a0_0x38fc = function () {
        return _0x33c192;
    }, a0_0x38fc();
}
function a0_0x4129() {
    var _0x43ae11 = [
        '100619Hgzfuk',
        '3025730EAxNVd',
        '27794696cmbIMl',
        '398948QgdVKJ',
        '742068wtEQwu',
        '11929428DdfjYl',
        '4405644bONAfw',
        '24WsFRAf',
        '9lYSfmV'
    ];
    a0_0x4129 = function () {
        return _0x43ae11;
    };
    return a0_0x4129();
}
var a0_0x13ea4d = a0_0xc80f;
(function (_0x82dd34, _0x2dd8e0) {
    var _0x577e4a = a0_0xc80f, _0x35c86f = _0x82dd34();
    while (!![]) {
        try {
            var _0x259977 = parseInt(_0x577e4a(0x181)) / 0x1 + -parseInt(_0x577e4a(0x186)) / 0x2 * (parseInt(_0x577e4a(0x183)) / 0x3) + -parseInt(_0x577e4a(0x189)) / 0x4 * (parseInt(_0x577e4a(0x18b)) / 0x5) + parseInt(_0x577e4a(0x18d)) / 0x6 * (parseInt(_0x577e4a(0x187)) / 0x7) + -parseInt(_0x577e4a(0x185)) / 0x8 + parseInt(_0x577e4a(0x18e)) / 0x9 * (parseInt(_0x577e4a(0x182)) / 0xa) + -parseInt(_0x577e4a(0x184)) / 0xb;
            if (_0x259977 === _0x2dd8e0)
                break;
            else
                _0x35c86f['push'](_0x35c86f['shift']());
        } catch (_0x3f48cd) {
            _0x35c86f['push'](_0x35c86f['shift']());
        }
    }
}(a0_0x38fc, 0x98e71));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0xc80f(_0x28c471, _0x3e1517) {
    var _0x5dc16b = a0_0x38fc();
    return a0_0xc80f = function (_0x2a4118, _0x3e679b) {
        _0x2a4118 = _0x2a4118 - 0x181;
        var _0x3dd8d5 = _0x5dc16b[_0x2a4118];
        return _0x3dd8d5;
    }, a0_0xc80f(_0x28c471, _0x3e1517);
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
BlockRegistry[a0_0x13ea4d(0x18f)]('candlestick', builder({
    'name': _t('Candlestick'),
    'chart_type': 'candlestick_chart',
    'render': render_block(_t('Candlestick Chart'), icons[a0_0x13ea4d(0x188)]),
    'default_option': {
        'xAxis': {
            'data': [
                '2017-10-24',
                '2017-10-25',
                '2017-10-26',
                '2017-10-27'
            ]
        },
        'yAxis': {},
        'series': [{
                'type': 'candlestick',
                'data': [
                    [
                        0x14,
                        0x22,
                        0xa,
                        0x26
                    ],
                    [
                        0x28,
                        0x23,
                        0x1e,
                        0x32
                    ],
                    [
                        0x1f,
                        0x26,
                        0x21,
                        0x2c
                    ],
                    [
                        0x26,
                        0xf,
                        0x5,
                        0x2a
                    ]
                ]
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'candlestick_chart' },
    'category': _t('Charts'),
    'isComponent'(_0x11d3ad) {
        var _0x3121f0 = a0_0x13ea4d;
        if (_0x11d3ad[_0x3121f0(0x18c)] && _0x11d3ad[_0x3121f0(0x18c)][_0x3121f0(0x18a)]('candlestick_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_candlestick',
    'main_category': 'chart',
    'block_category': 'candlestick chart',
    'search_sensitive': !![],
    'enable_drill_down': !![]
}));