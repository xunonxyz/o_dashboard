(function (_0x4b69df, _0x3a07ce) {
    var _0x58eb9c = a0_0x4cab, _0x525ca3 = _0x4b69df();
    while (!![]) {
        try {
            var _0x30cc6f = parseInt(_0x58eb9c(0xeb)) / 0x1 + parseInt(_0x58eb9c(0xe8)) / 0x2 + -parseInt(_0x58eb9c(0xe6)) / 0x3 * (parseInt(_0x58eb9c(0xe4)) / 0x4) + -parseInt(_0x58eb9c(0xea)) / 0x5 + parseInt(_0x58eb9c(0xe7)) / 0x6 + -parseInt(_0x58eb9c(0xe9)) / 0x7 + parseInt(_0x58eb9c(0xe5)) / 0x8 * (parseInt(_0x58eb9c(0xec)) / 0x9);
            if (_0x30cc6f === _0x3a07ce)
                break;
            else
                _0x525ca3['push'](_0x525ca3['shift']());
        } catch (_0x233ecc) {
            _0x525ca3['push'](_0x525ca3['shift']());
        }
    }
}(a0_0x2332, 0xb6d95));
var a0_0x2177c8 = a0_0x4ada;
(function (_0x323980, _0x3c2173) {
    var _0x200dbf = a0_0x4ada, _0x413195 = _0x323980();
    while (!![]) {
        try {
            var _0x447233 = -parseInt(_0x200dbf(0x117)) / 0x1 + -parseInt(_0x200dbf(0x114)) / 0x2 + -parseInt(_0x200dbf(0x10d)) / 0x3 * (parseInt(_0x200dbf(0x112)) / 0x4) + -parseInt(_0x200dbf(0x10f)) / 0x5 * (parseInt(_0x200dbf(0x113)) / 0x6) + -parseInt(_0x200dbf(0x115)) / 0x7 + -parseInt(_0x200dbf(0x118)) / 0x8 + parseInt(_0x200dbf(0x116)) / 0x9;
            if (_0x447233 === _0x3c2173)
                break;
            else
                _0x413195['push'](_0x413195['shift']());
        } catch (_0x14cca9) {
            _0x413195['push'](_0x413195['shift']());
        }
    }
}(a0_0x8df1, 0x30f59));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
function a0_0x4cab(_0x5d5abb, _0x105f55) {
    var _0x2332ea = a0_0x2332();
    return a0_0x4cab = function (_0x4cab51, _0x3e08a6) {
        _0x4cab51 = _0x4cab51 - 0xe4;
        var _0x422b77 = _0x2332ea[_0x4cab51];
        return _0x422b77;
    }, a0_0x4cab(_0x5d5abb, _0x105f55);
}
function a0_0x8df1() {
    var _0xe13f3b = [
        'classList',
        '2536INLBtP',
        '36abiKJV',
        '689228hFqqaJ',
        '795711NBLIRf',
        '13112451QZEjTu',
        '319982ojaRbO',
        '978744GsoXaB',
        'bar_chart_svg',
        '1104FTEuRN',
        'add',
        '102065KNTonz',
        'contains'
    ];
    return a0_0x8df1 = function () {
        return _0xe13f3b;
    }, a0_0x8df1();
}
import { _t } from '@web/core/l10n/translation';
function a0_0x4ada(_0x559503, _0x117879) {
    var _0x29a590 = a0_0x8df1();
    return a0_0x4ada = function (_0x5d4539, _0x49ad04) {
        _0x5d4539 = _0x5d4539 - 0x10c;
        var _0x17b483 = _0x29a590[_0x5d4539];
        return _0x17b483;
    }, a0_0x4ada(_0x559503, _0x117879);
}
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
BlockRegistry[a0_0x2177c8(0x10e)]('bar_chart', builder({
    'name': _t('Bar Chart'),
    'chart_type': 'bar_chart',
    'render': render_block(_t('Bar Chart'), icons[a0_0x2177c8(0x10c)]),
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
                    0x78,
                    0xc8,
                    0x96,
                    0x50,
                    0x46,
                    0x6e,
                    0x82
                ],
                'type': 'bar',
                'showBackground': !![],
                'backgroundStyle': { 'color': 'rgba(180, 180, 180, 0.2)' }
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'bar_chart' },
    'category': _t('Charts'),
    'select': !![],
    'isComponent'(_0x2c012c) {
        var _0x569de8 = a0_0x2177c8;
        if (_0x2c012c[_0x569de8(0x111)] && _0x2c012c['classList'][_0x569de8(0x110)]('bar_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_bar_chart',
    'main_category': 'chart',
    'block_category': 'bar chart',
    'search_sensitive': !![],
    'enable_drill_down': !![]
}));
function a0_0x2332() {
    var _0x47c137 = [
        '2918442qDhtJS',
        '1316498vsJlXm',
        '4763962baYsMo',
        '7048225UukcKl',
        '23095jTDwaM',
        '7030143hpYGcC',
        '383984qAzsou',
        '24rSrISD',
        '21SfVFGr'
    ];
    a0_0x2332 = function () {
        return _0x47c137;
    };
    return a0_0x2332();
}