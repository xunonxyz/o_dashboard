(function (_0x4e0004, _0x38df5f) {
    var _0x1f8ffd = a0_0x4872, _0x10f8fd = _0x4e0004();
    while (!![]) {
        try {
            var _0x66fa8 = -parseInt(_0x1f8ffd(0x198)) / 0x1 * (parseInt(_0x1f8ffd(0x199)) / 0x2) + -parseInt(_0x1f8ffd(0x19c)) / 0x3 + parseInt(_0x1f8ffd(0x196)) / 0x4 + parseInt(_0x1f8ffd(0x194)) / 0x5 * (parseInt(_0x1f8ffd(0x193)) / 0x6) + parseInt(_0x1f8ffd(0x19a)) / 0x7 + parseInt(_0x1f8ffd(0x195)) / 0x8 + -parseInt(_0x1f8ffd(0x197)) / 0x9 * (parseInt(_0x1f8ffd(0x19b)) / 0xa);
            if (_0x66fa8 === _0x38df5f)
                break;
            else
                _0x10f8fd['push'](_0x10f8fd['shift']());
        } catch (_0x395401) {
            _0x10f8fd['push'](_0x10f8fd['shift']());
        }
    }
}(a0_0x2084, 0x3a804));
function a0_0x177e() {
    var _0x4563f3 = [
        'value',
        '40246JjVNSq',
        '64715lBxBsg',
        '5959296PZUCKS',
        'add',
        '914433ipdJah',
        '1058839yrPMrI',
        '2864688dNiJYG',
        'graphic',
        'contains',
        'classList',
        '162qlQWIl',
        'LinearGradient',
        '6142405kaEAHn'
    ];
    return a0_0x177e = function () {
        return _0x4563f3;
    }, a0_0x177e();
}
var a0_0x17b9f3 = a0_0x26d0;
(function (_0xde62c2, _0x2945fa) {
    var _0x3b045b = a0_0x26d0, _0x1f6ec3 = _0xde62c2();
    while (!![]) {
        try {
            var _0x483579 = parseInt(_0x3b045b(0x1cb)) / 0x1 + parseInt(_0x3b045b(0x1c6)) / 0x2 + -parseInt(_0x3b045b(0x1ca)) / 0x3 + parseInt(_0x3b045b(0x1c8)) / 0x4 + -parseInt(_0x3b045b(0x1c4)) / 0x5 + parseInt(_0x3b045b(0x1c2)) / 0x6 * (parseInt(_0x3b045b(0x1c7)) / 0x7) + -parseInt(_0x3b045b(0x1cc)) / 0x8;
            if (_0x483579 === _0x2945fa)
                break;
            else
                _0x1f6ec3['push'](_0x1f6ec3['shift']());
        } catch (_0x41fae4) {
            _0x1f6ec3['push'](_0x1f6ec3['shift']());
        }
    }
}(a0_0x177e, 0xe252f));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0x2084() {
    var _0x128802 = [
        '725964iLXgpU',
        '2850855bqfgnC',
        '281970zJZSUt',
        '878853sfuPPc',
        '1504182OpeyNG',
        '5WEbUpc',
        '3338688dyfKIV',
        '1198416xSVCAd',
        '153rOyEwJ',
        '1CdsTsP'
    ];
    a0_0x2084 = function () {
        return _0x128802;
    };
    return a0_0x2084();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
function a0_0x26d0(_0x2e7bae, _0x36dcce) {
    var _0x44b789 = a0_0x177e();
    return a0_0x26d0 = function (_0x48c52f, _0x71dbe2) {
        _0x48c52f = _0x48c52f - 0x1c1;
        var _0x1cd3f6 = _0x44b789[_0x48c52f];
        return _0x1cd3f6;
    }, a0_0x26d0(_0x2e7bae, _0x36dcce);
}
function a0_0x4872(_0x8f3ee0, _0x3de577) {
    var _0x2084e6 = a0_0x2084();
    return a0_0x4872 = function (_0x4872a9, _0x2b4e6b) {
        _0x4872a9 = _0x4872a9 - 0x193;
        var _0xbb96e8 = _0x2084e6[_0x4872a9];
        return _0xbb96e8;
    }, a0_0x4872(_0x8f3ee0, _0x3de577);
}
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
var echartData = [
        0x28,
        -0x8,
        -0x14,
        0x1e,
        -0xa,
        0x19,
        0x28,
        -0x8,
        -0x14,
        0x1e,
        -0xa,
        0x19
    ], seriesData = echartData['map']((_0x17cdf3, _0x1c7951) => {
        return {
            ..._0x17cdf3,
            'value': _0x17cdf3,
            'itemStyle': {
                'borderRadius': _0x17cdf3 > 0x0 ? [
                    0x32,
                    0x32,
                    0x0,
                    0x0
                ] : [
                    0x0,
                    0x0,
                    0x32,
                    0x32
                ]
            }
        };
    });
BlockRegistry[a0_0x17b9f3(0x1c9)]('custom_chart', builder({
    'name': _t('Custom Chart'),
    'chart_type': 'custom_chart',
    'render': render_block(_t('Custom Chart'), icons['custom_chart_svg']),
    'default_option': {
        'backgroundColor': '#fff',
        'grid': {
            'top': '15%',
            'right': '10%',
            'left': '10%',
            'bottom': '12%'
        },
        'xAxis': [{
                'type': 'category',
                'data': [
                    '2019Q1',
                    '2019Q2',
                    '2019Q3',
                    '2019Q4',
                    '2019Q5',
                    '2019Q6',
                    '2019Q1',
                    '2019Q2',
                    '2019Q3',
                    '2019Q4',
                    '2019Q5',
                    '2019Q6'
                ],
                'axisLabel': { 'show': ![] },
                'axisLine': { 'lineStyle': { 'color': '#E6E6E6' } },
                'axisTick': { 'show': ![] }
            }],
        'yAxis': [{
                'axisLabel': {
                    'formatter': '{value}%',
                    'color': '#999',
                    'textStyle': { 'fontSize': 0xc }
                },
                'axisLine': { 'lineStyle': { 'color': 'rgba(107,107,107,0.37)' } },
                'axisTick': { 'show': ![] },
                'splitLine': { 'lineStyle': { 'color': '#F0F0F0' } }
            }],
        'series': [
            {
                'type': 'bar',
                'data': seriesData,
                'barWidth': '20px',
                'itemStyle': {
                    'normal': {
                        'color': function (_0x1f661a) {
                            var _0x478021 = a0_0x17b9f3;
                            console['log'](seriesData);
                            let _0x2385af = _0x1f661a[_0x478021(0x1c5)] > 0x0 ? [
                                '#FF5F47',
                                '#fff'
                            ] : [
                                '#fff',
                                '#21CC88'
                            ];
                            return new echarts[(_0x478021(0x1cd))][(_0x478021(0x1c3))](0x0, 0x0, 0x0, 0x1, [
                                {
                                    'offset': 0x0,
                                    'color': _0x2385af[0x0]
                                },
                                {
                                    'offset': 0x1,
                                    'color': _0x2385af[0x1]
                                }
                            ], ![]);
                        }
                    }
                }
            },
            {
                'data': [
                    0xa,
                    0x12,
                    0xf,
                    0x14,
                    0x10,
                    0xa,
                    0xa,
                    0x12,
                    0xf,
                    0x14,
                    0x10,
                    0xa
                ],
                'type': 'line',
                'smooth': !![],
                'name': _t('折线图'),
                'symbol': 'none',
                'areaStyle': {
                    'color': new echarts[(a0_0x17b9f3(0x1cd))][(a0_0x17b9f3(0x1c3))](0x0, 0x0, 0x0, 0x1, [
                        {
                            'offset': 0x0,
                            'color': 'rgba(43, 218, 230, 0.4)'
                        },
                        {
                            'offset': 0x1,
                            'color': 'rgba(79, 250, 227, 0)'
                        }
                    ])
                },
                'itemStyle': { 'normal': { 'lineStyle': { 'color': 'rgba(60, 185, 226, 1)' } } }
            }
        ]
    },
    'class': 'custom_chart',
    'traits': default_chart_trait,
    'content': { 'type': 'custom_chart' },
    'category': _t('Charts'),
    'isComponent'(_0x16cdd9) {
        var _0x4769bd = a0_0x17b9f3;
        if (_0x16cdd9[_0x4769bd(0x1c1)] && _0x16cdd9[_0x4769bd(0x1c1)][_0x4769bd(0x1ce)]('custom_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_custom_chart',
    'main_category': 'chart',
    'search_sensitive': !![]
}));