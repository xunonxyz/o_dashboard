(function (_0x1bdb61, _0x55c5fe) {
    var _0x13cae9 = a0_0x5ac9, _0x36a91c = _0x1bdb61();
    while (!![]) {
        try {
            var _0x3217c3 = parseInt(_0x13cae9(0x170)) / 0x1 + -parseInt(_0x13cae9(0x171)) / 0x2 + -parseInt(_0x13cae9(0x16e)) / 0x3 + -parseInt(_0x13cae9(0x16a)) / 0x4 + parseInt(_0x13cae9(0x16c)) / 0x5 * (-parseInt(_0x13cae9(0x16b)) / 0x6) + -parseInt(_0x13cae9(0x16f)) / 0x7 + -parseInt(_0x13cae9(0x172)) / 0x8 * (-parseInt(_0x13cae9(0x16d)) / 0x9);
            if (_0x3217c3 === _0x55c5fe)
                break;
            else
                _0x36a91c['push'](_0x36a91c['shift']());
        } catch (_0x1338c2) {
            _0x36a91c['push'](_0x36a91c['shift']());
        }
    }
}(a0_0x35b7, 0x8f097));
var a0_0x5e940e = a0_0x4be7;
(function (_0x219ff9, _0x4bc670) {
    var _0x3bfff1 = a0_0x4be7, _0x595e17 = _0x219ff9();
    while (!![]) {
        try {
            var _0x1dfbd7 = -parseInt(_0x3bfff1(0xf1)) / 0x1 * (-parseInt(_0x3bfff1(0xfa)) / 0x2) + parseInt(_0x3bfff1(0xf3)) / 0x3 + -parseInt(_0x3bfff1(0xef)) / 0x4 * (parseInt(_0x3bfff1(0xfc)) / 0x5) + -parseInt(_0x3bfff1(0xf2)) / 0x6 * (-parseInt(_0x3bfff1(0xf8)) / 0x7) + -parseInt(_0x3bfff1(0xf4)) / 0x8 * (-parseInt(_0x3bfff1(0xf6)) / 0x9) + parseInt(_0x3bfff1(0xfb)) / 0xa + -parseInt(_0x3bfff1(0xf7)) / 0xb;
            if (_0x1dfbd7 === _0x4bc670)
                break;
            else
                _0x595e17['push'](_0x595e17['shift']());
        } catch (_0x242d15) {
            _0x595e17['push'](_0x595e17['shift']());
        }
    }
}(a0_0x53b6, 0xac5bc));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0x35b7() {
    var _0x1600cd = [
        '4135wdgtqc',
        '7257105jwMRMx',
        '3496488FJESms',
        '465640BKUYvO',
        '173209ZQgVPu',
        '1818172rLLqLx',
        '40TluQLL',
        '3344804hOgzXo',
        '4656kAUPWs'
    ];
    a0_0x35b7 = function () {
        return _0x1600cd;
    };
    return a0_0x35b7();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0x5ac9(_0x19c916, _0x2e7419) {
    var _0x35b7e0 = a0_0x35b7();
    return a0_0x5ac9 = function (_0x5ac9ad, _0x36297e) {
        _0x5ac9ad = _0x5ac9ad - 0x16a;
        var _0x277891 = _0x35b7e0[_0x5ac9ad];
        return _0x277891;
    }, a0_0x5ac9(_0x19c916, _0x2e7419);
}
function a0_0x4be7(_0x44f303, _0x26e92e) {
    var _0xe4db9b = a0_0x53b6();
    return a0_0x4be7 = function (_0x58854f, _0x2b8150) {
        _0x58854f = _0x58854f - 0xef;
        var _0x5aea27 = _0xe4db9b[_0x58854f];
        return _0x5aea27;
    }, a0_0x4be7(_0x44f303, _0x26e92e);
}
function a0_0x53b6() {
    var _0x511bae = [
        'classList',
        '759879qQoHjq',
        '21826046TMVonk',
        '2905VucJoa',
        'add',
        '2456014EOKNhP',
        '2749160CsmcMr',
        '3744340ZxpjAI',
        '4gBvfTQ',
        'contains',
        '1QNOTSe',
        '12234fyFZrg',
        '2509899eoFboQ',
        '24CqEgXH'
    ];
    return a0_0x53b6 = function () {
        return _0x511bae;
    }, a0_0x53b6();
}
BlockRegistry[a0_0x5e940e(0xf9)]('line_chart', builder({
    'name': _t('Line Chart'),
    'chart_type': 'line_chart',
    'render': render_block(_t('Line'), icons['line_chart_svg']),
    'default_option': {
        'xAxis': {
            'type': 'category',
            'data': [
                'Mon',
                'Tue',
                'Wed',
                'Thu',
                'Fri',
                'Sat',
                'Sun'
            ]
        },
        'yAxis': { 'type': 'value' },
        'series': [{
                'data': [
                    0x96,
                    0xe6,
                    0xe0,
                    0xda,
                    0x87,
                    0x93,
                    0x104
                ],
                'type': 'line'
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'line_chart' },
    'category': _t('Charts'),
    'select': !![],
    'isComponent'(_0x49ccd4) {
        var _0x355720 = a0_0x5e940e;
        if (_0x49ccd4[_0x355720(0xf5)] && _0x49ccd4[_0x355720(0xf5)][_0x355720(0xf0)]('line_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_line_chart',
    'main_category': 'chart',
    'block_category': 'line chart',
    'search_sensitive': !![],
    'enable_drill_down': !![]
}));