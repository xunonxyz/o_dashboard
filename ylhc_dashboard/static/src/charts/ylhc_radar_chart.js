(function (_0x5323f4, _0x193bc9) {
    var _0x21b7ae = a0_0xa76e, _0x5ee307 = _0x5323f4();
    while (!![]) {
        try {
            var _0x586c35 = -parseInt(_0x21b7ae(0x1ce)) / 0x1 + parseInt(_0x21b7ae(0x1ca)) / 0x2 * (parseInt(_0x21b7ae(0x1c9)) / 0x3) + parseInt(_0x21b7ae(0x1cd)) / 0x4 + -parseInt(_0x21b7ae(0x1cc)) / 0x5 * (parseInt(_0x21b7ae(0x1cb)) / 0x6) + -parseInt(_0x21b7ae(0x1c7)) / 0x7 * (-parseInt(_0x21b7ae(0x1c5)) / 0x8) + parseInt(_0x21b7ae(0x1c4)) / 0x9 * (-parseInt(_0x21b7ae(0x1c6)) / 0xa) + parseInt(_0x21b7ae(0x1c8)) / 0xb;
            if (_0x586c35 === _0x193bc9)
                break;
            else
                _0x5ee307['push'](_0x5ee307['shift']());
        } catch (_0x540473) {
            _0x5ee307['push'](_0x5ee307['shift']());
        }
    }
}(a0_0x1b6b, 0xea25f));
var a0_0x1b7f8a = a0_0xad26;
function a0_0x44c3() {
    var _0x2cc0e9 = [
        '5541880OcjfCg',
        '16PWXfIe',
        'radar_chart_svg',
        '68852lTOIFO',
        '12015792QfTBgs',
        '3706262qPjYGX',
        '1513707mrYIfY',
        'classList',
        '6EqJueX',
        '1902684oZxTGF',
        'add',
        'contains',
        '1941280syylyR'
    ];
    return a0_0x44c3 = function () {
        return _0x2cc0e9;
    }, a0_0x44c3();
}
function a0_0xad26(_0x4f8684, _0x1145c2) {
    var _0x4e80f5 = a0_0x44c3();
    return a0_0xad26 = function (_0x7237af, _0x48352b) {
        _0x7237af = _0x7237af - 0xab;
        var _0x470fe6 = _0x4e80f5[_0x7237af];
        return _0x470fe6;
    }, a0_0xad26(_0x4f8684, _0x1145c2);
}
(function (_0x1edbbf, _0x45903a) {
    var _0x37b239 = a0_0xad26, _0x1d66b8 = _0x1edbbf();
    while (!![]) {
        try {
            var _0x54a4d8 = -parseInt(_0x37b239(0xae)) / 0x1 * (parseInt(_0x37b239(0xac)) / 0x2) + parseInt(_0x37b239(0xb1)) / 0x3 + parseInt(_0x37b239(0xb4)) / 0x4 + -parseInt(_0x37b239(0xab)) / 0x5 * (-parseInt(_0x37b239(0xb3)) / 0x6) + parseInt(_0x37b239(0xb0)) / 0x7 + parseInt(_0x37b239(0xb7)) / 0x8 + -parseInt(_0x37b239(0xaf)) / 0x9;
            if (_0x54a4d8 === _0x45903a)
                break;
            else
                _0x1d66b8['push'](_0x1d66b8['shift']());
        } catch (_0x4ced64) {
            _0x1d66b8['push'](_0x1d66b8['shift']());
        }
    }
}(a0_0x44c3, 0xedff6));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
function a0_0xa76e(_0x11e68f, _0x47adb3) {
    var _0x1b6b58 = a0_0x1b6b();
    return a0_0xa76e = function (_0xa76e91, _0x3490ea) {
        _0xa76e91 = _0xa76e91 - 0x1c4;
        var _0x559ba4 = _0x1b6b58[_0xa76e91];
        return _0x559ba4;
    }, a0_0xa76e(_0x11e68f, _0x47adb3);
}
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0x1b6b() {
    var _0x24d0e0 = [
        '51590BmfxHd',
        '5518168LCiaOT',
        '413388FDIUkv',
        '9uorLBG',
        '8SKLpnJ',
        '10652800BVbFzg',
        '3204397TbmSiS',
        '13397879RTeBpw',
        '27zODXtj',
        '270898IvURip',
        '1068JLBQRM'
    ];
    a0_0x1b6b = function () {
        return _0x24d0e0;
    };
    return a0_0x1b6b();
}
BlockRegistry[a0_0x1b7f8a(0xb5)]('radar', builder({
    'name': _t('Radar Chart'),
    'chart_type': 'radar_chart',
    'render': render_block(_t('Radar Chart'), icons[a0_0x1b7f8a(0xad)]),
    'default_option': {
        'title': { 'text': _t('Basic Radar Chart') },
        'legend': {
            'data': [
                _t('Allocated Budget'),
                _t('Actual Spending')
            ]
        },
        'radar': {
            'indicator': [
                {
                    'name': _t('Sales'),
                    'max': 0x1964
                },
                {
                    'name': _t('Administration'),
                    'max': 0x3e80
                },
                {
                    'name': _t('Information Technology'),
                    'max': 0x7530
                },
                {
                    'name': _t('Customer Support'),
                    'max': 0x9470
                },
                {
                    'name': _t('Development'),
                    'max': 0xcb20
                },
                {
                    'name': _t('Marketing'),
                    'max': 0x61a8
                }
            ]
        },
        'series': [{
                'name': _t('Budget vs spending'),
                'type': 'radar',
                'data': [
                    {
                        'value': [
                            0x1068,
                            0xbb8,
                            0x4e20,
                            0x88b8,
                            0xc350,
                            0x4650
                        ],
                        'name': _t('Allocated Budget')
                    },
                    {
                        'value': [
                            0x1388,
                            0x36b0,
                            0x6d60,
                            0x6590,
                            0xa410,
                            0x5208
                        ],
                        'name': _t('Actual Spending')
                    }
                ]
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'radar_chart' },
    'category': _t('Charts'),
    'isComponent'(_0x973594) {
        var _0x322968 = a0_0x1b7f8a;
        if (_0x973594[_0x322968(0xb2)] && _0x973594['classList'][_0x322968(0xb6)]('radar_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_radar_chart',
    'main_category': 'chart',
    'block_category': 'radar chart',
    'search_sensitive': !![],
    'enable_drill_down': !![]
}));