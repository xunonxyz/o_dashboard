(function (_0x42de91, _0x54fe25) {
    var _0x17bba0 = a0_0x39b6, _0x2c9081 = _0x42de91();
    while (!![]) {
        try {
            var _0x1e6a09 = -parseInt(_0x17bba0(0x117)) / 0x1 + -parseInt(_0x17bba0(0x119)) / 0x2 + -parseInt(_0x17bba0(0x11b)) / 0x3 * (parseInt(_0x17bba0(0x11e)) / 0x4) + parseInt(_0x17bba0(0x11a)) / 0x5 + -parseInt(_0x17bba0(0x11f)) / 0x6 + -parseInt(_0x17bba0(0x11d)) / 0x7 * (parseInt(_0x17bba0(0x11c)) / 0x8) + parseInt(_0x17bba0(0x118)) / 0x9;
            if (_0x1e6a09 === _0x54fe25)
                break;
            else
                _0x2c9081['push'](_0x2c9081['shift']());
        } catch (_0x47a817) {
            _0x2c9081['push'](_0x2c9081['shift']());
        }
    }
}(a0_0x2050, 0x95006));
function a0_0x5c24() {
    var _0xec4f2a = [
        '4613JOmzfO',
        '722025OpuAVY',
        '2104597maUNMv',
        '6EXroBK',
        'classList',
        '99ASOZYC',
        '457588BodWVg',
        'add',
        '2435745OAXIJf',
        '522434rDMqnu',
        'contains',
        '313860NmSnxy',
        '4552aBYXSE',
        '6dFGfkC'
    ];
    return a0_0x5c24 = function () {
        return _0xec4f2a;
    }, a0_0x5c24();
}
var a0_0x3473fa = a0_0x53e6;
(function (_0x264652, _0x37f925) {
    var _0x57d0c8 = a0_0x53e6, _0x5b4d94 = _0x264652();
    while (!![]) {
        try {
            var _0x3d647f = parseInt(_0x57d0c8(0x1f4)) / 0x1 + parseInt(_0x57d0c8(0x1ee)) / 0x2 + -parseInt(_0x57d0c8(0x1f2)) / 0x3 * (-parseInt(_0x57d0c8(0x1eb)) / 0x4) + parseInt(_0x57d0c8(0x1ed)) / 0x5 * (-parseInt(_0x57d0c8(0x1f6)) / 0x6) + parseInt(_0x57d0c8(0x1f3)) / 0x7 * (parseInt(_0x57d0c8(0x1f1)) / 0x8) + parseInt(_0x57d0c8(0x1f8)) / 0x9 * (-parseInt(_0x57d0c8(0x1f0)) / 0xa) + -parseInt(_0x57d0c8(0x1f5)) / 0xb;
            if (_0x3d647f === _0x37f925)
                break;
            else
                _0x5b4d94['push'](_0x5b4d94['shift']());
        } catch (_0x114ac1) {
            _0x5b4d94['push'](_0x5b4d94['shift']());
        }
    }
}(a0_0x5c24, 0x89855));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x53e6(_0x4874c4, _0x5936ee) {
    var _0x464bad = a0_0x5c24();
    return a0_0x53e6 = function (_0xc52222, _0x571d73) {
        _0xc52222 = _0xc52222 - 0x1eb;
        var _0x182706 = _0x464bad[_0xc52222];
        return _0x182706;
    }, a0_0x53e6(_0x4874c4, _0x5936ee);
}
function a0_0x39b6(_0x2673d2, _0x26d561) {
    var _0x205019 = a0_0x2050();
    return a0_0x39b6 = function (_0x39b65e, _0x577742) {
        _0x39b65e = _0x39b65e - 0x117;
        var _0x36c035 = _0x205019[_0x39b65e];
        return _0x36c035;
    }, a0_0x39b6(_0x2673d2, _0x26d561);
}
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
BlockRegistry[a0_0x3473fa(0x1ec)]('pie', builder({
    'name': _t('Pie Chart'),
    'chart_type': 'pie_chart',
    'render': render_block(_t('Pie Chart'), icons['pie_chart_svg']),
    'default_option': {
        'title': {
            'text': _t('Referer of a Website'),
            'subtext': _t('Fake Data'),
            'left': 'center'
        },
        'tooltip': { 'trigger': 'item' },
        'legend': {
            'orient': 'vertical',
            'left': 'left'
        },
        'series': [{
                'name': _t('Access From'),
                'type': 'pie',
                'radius': '50%',
                'data': [
                    {
                        'value': 0x418,
                        'name': _t('Search Engine')
                    },
                    {
                        'value': 0x2df,
                        'name': _t('Direct')
                    },
                    {
                        'value': 0x244,
                        'name': _t('Email')
                    },
                    {
                        'value': 0x1e4,
                        'name': _t('Union Ads')
                    },
                    {
                        'value': 0x12c,
                        'name': _t('Video Ads')
                    }
                ],
                'emphasis': {
                    'itemStyle': {
                        'shadowBlur': 0xa,
                        'shadowOffsetX': 0x0,
                        'shadowColor': 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'pie_chart' },
    'category': _t('Chart'),
    'isComponent'(_0x353d31) {
        var _0x45012b = a0_0x3473fa;
        if (_0x353d31[_0x45012b(0x1f7)] && _0x353d31['classList'][_0x45012b(0x1ef)]('pie_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_pie_chart',
    'main_category': 'chart',
    'block_category': 'pie chart',
    'search_sensitive': !![],
    'enable_drill_down': !![]
}));
function a0_0x2050() {
    var _0x4d8131 = [
        '2792775vmSWWe',
        '9txubZJ',
        '4425992heOLKf',
        '7yEQVYr',
        '937188nBxVVp',
        '3804324hxEIXx',
        '225174dFTODy',
        '26222904uPsJfu',
        '1493066yJbRsa'
    ];
    a0_0x2050 = function () {
        return _0x4d8131;
    };
    return a0_0x2050();
}