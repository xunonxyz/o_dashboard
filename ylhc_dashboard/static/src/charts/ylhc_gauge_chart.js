function a0_0x94cc(_0x26906d, _0x8c2594) {
    var _0x3d372a = a0_0x3d37();
    return a0_0x94cc = function (_0x94cc97, _0x335cdc) {
        _0x94cc97 = _0x94cc97 - 0x14b;
        var _0x488db1 = _0x3d372a[_0x94cc97];
        return _0x488db1;
    }, a0_0x94cc(_0x26906d, _0x8c2594);
}
function a0_0x3d37() {
    var _0x84d86b = [
        '208586XvBxEE',
        '1lSdsyg',
        '205566UdavXI',
        '744944FlfoWz',
        '1120770ldfnaN',
        '1723784ziQNvY',
        '42rWqPSm',
        '296124tZpbSg',
        '957015MDxFpn'
    ];
    a0_0x3d37 = function () {
        return _0x84d86b;
    };
    return a0_0x3d37();
}
(function (_0xe1c5fe, _0x288b8e) {
    var _0x7db9dc = a0_0x94cc, _0x444453 = _0xe1c5fe();
    while (!![]) {
        try {
            var _0x520583 = parseInt(_0x7db9dc(0x153)) / 0x1 * (parseInt(_0x7db9dc(0x152)) / 0x2) + -parseInt(_0x7db9dc(0x150)) / 0x3 + parseInt(_0x7db9dc(0x14c)) / 0x4 + -parseInt(_0x7db9dc(0x151)) / 0x5 + parseInt(_0x7db9dc(0x14b)) / 0x6 * (-parseInt(_0x7db9dc(0x14f)) / 0x7) + parseInt(_0x7db9dc(0x14e)) / 0x8 + parseInt(_0x7db9dc(0x14d)) / 0x9;
            if (_0x520583 === _0x288b8e)
                break;
            else
                _0x444453['push'](_0x444453['shift']());
        } catch (_0x4088b0) {
            _0x444453['push'](_0x444453['shift']());
        }
    }
}(a0_0x3d37, 0x20ec7));
var a0_0x311f4a = a0_0x5798;
(function (_0x542165, _0x44f64a) {
    var _0x1649c1 = a0_0x5798, _0x2f9e2d = _0x542165();
    while (!![]) {
        try {
            var _0x5c1c00 = parseInt(_0x1649c1(0xdd)) / 0x1 + -parseInt(_0x1649c1(0xe5)) / 0x2 * (parseInt(_0x1649c1(0xe7)) / 0x3) + parseInt(_0x1649c1(0xe6)) / 0x4 + parseInt(_0x1649c1(0xe4)) / 0x5 + parseInt(_0x1649c1(0xe2)) / 0x6 * (parseInt(_0x1649c1(0xe8)) / 0x7) + -parseInt(_0x1649c1(0xde)) / 0x8 + parseInt(_0x1649c1(0xe0)) / 0x9;
            if (_0x5c1c00 === _0x44f64a)
                break;
            else
                _0x2f9e2d['push'](_0x2f9e2d['shift']());
        } catch (_0x214cb3) {
            _0x2f9e2d['push'](_0x2f9e2d['shift']());
        }
    }
}(a0_0xae32, 0xdca98));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0xae32() {
    var _0x482b3b = [
        'classList',
        '3090537pqhsZo',
        'contains',
        '9848880gnaFos',
        'add',
        '4694320iBxcDE',
        '2KNIzeX',
        '748148ajMqiK',
        '4483509DVSZQj',
        '7xDHqwH',
        'gauge_chart_svg',
        '1062459DFsAFM',
        '14199184eYmLOO'
    ];
    return a0_0xae32 = function () {
        return _0x482b3b;
    }, a0_0xae32();
}
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
function a0_0x5798(_0x50258e, _0x3c7054) {
    var _0x1debd2 = a0_0xae32();
    return a0_0x5798 = function (_0x1dfb49, _0x37d380) {
        _0x1dfb49 = _0x1dfb49 - 0xdc;
        var _0x5281b1 = _0x1debd2[_0x1dfb49];
        return _0x5281b1;
    }, a0_0x5798(_0x50258e, _0x3c7054);
}
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
BlockRegistry[a0_0x311f4a(0xe3)]('gauge_chart', builder({
    'name': _t('Gauge Chart'),
    'chart_type': 'gauge_chart',
    'render': render_block(_t('Gauge Chart'), icons[a0_0x311f4a(0xdc)]),
    'default_option': {
        'series': [{
                'type': 'gauge',
                'progress': {
                    'show': !![],
                    'width': 0x12
                },
                'axisLine': { 'lineStyle': { 'width': 0x12 } },
                'axisTick': { 'show': ![] },
                'splitLine': {
                    'length': 0xf,
                    'lineStyle': {
                        'width': 0x2,
                        'color': '#999'
                    }
                },
                'axisLabel': {
                    'distance': 0x19,
                    'color': '#999',
                    'fontSize': 0x14
                },
                'anchor': {
                    'show': !![],
                    'showAbove': !![],
                    'size': 0x19,
                    'itemStyle': { 'borderWidth': 0xa }
                },
                'title': { 'show': ![] },
                'detail': {
                    'valueAnimation': !![],
                    'fontSize': 0x50,
                    'offsetCenter': [
                        0x0,
                        '70%'
                    ]
                },
                'data': [{ 'value': 0x46 }]
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'gauge_chart' },
    'category': _t('Chart'),
    'isComponent'(_0x2dde9c) {
        var _0x381f09 = a0_0x311f4a;
        if (_0x2dde9c[_0x381f09(0xdf)] && _0x2dde9c['classList'][_0x381f09(0xe1)]('gauge_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_gauge_chart',
    'main_category': 'chart',
    'block_category': 'gauge chart',
    'search_sensitive': !![],
    'enable_drill_down': ![]
}));