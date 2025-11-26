(function (_0x505260, _0x3ef8b2) {
    var _0x20f03e = a0_0x5c3c, _0x4e545e = _0x505260();
    while (!![]) {
        try {
            var _0x13b048 = -parseInt(_0x20f03e(0xaa)) / 0x1 * (parseInt(_0x20f03e(0xa7)) / 0x2) + -parseInt(_0x20f03e(0xa2)) / 0x3 * (-parseInt(_0x20f03e(0xa9)) / 0x4) + parseInt(_0x20f03e(0xa1)) / 0x5 * (-parseInt(_0x20f03e(0xa3)) / 0x6) + parseInt(_0x20f03e(0x9e)) / 0x7 + -parseInt(_0x20f03e(0xa4)) / 0x8 * (parseInt(_0x20f03e(0x9f)) / 0x9) + -parseInt(_0x20f03e(0xa5)) / 0xa * (parseInt(_0x20f03e(0xa8)) / 0xb) + -parseInt(_0x20f03e(0xa0)) / 0xc * (-parseInt(_0x20f03e(0xa6)) / 0xd);
            if (_0x13b048 === _0x3ef8b2)
                break;
            else
                _0x4e545e['push'](_0x4e545e['shift']());
        } catch (_0x2db287) {
            _0x4e545e['push'](_0x4e545e['shift']());
        }
    }
}(a0_0x1331, 0xee1b3));
var a0_0x286435 = a0_0x27d3;
(function (_0x9b5b14, _0x83c588) {
    var _0x3960ac = a0_0x27d3, _0x43bddc = _0x9b5b14();
    while (!![]) {
        try {
            var _0x1a8756 = parseInt(_0x3960ac(0x1f8)) / 0x1 * (-parseInt(_0x3960ac(0x1ff)) / 0x2) + -parseInt(_0x3960ac(0x1fa)) / 0x3 * (-parseInt(_0x3960ac(0x1f7)) / 0x4) + -parseInt(_0x3960ac(0x1f6)) / 0x5 * (-parseInt(_0x3960ac(0x1f9)) / 0x6) + -parseInt(_0x3960ac(0x200)) / 0x7 * (parseInt(_0x3960ac(0x1fb)) / 0x8) + parseInt(_0x3960ac(0x1f3)) / 0x9 + parseInt(_0x3960ac(0x1fd)) / 0xa + parseInt(_0x3960ac(0x1f4)) / 0xb * (-parseInt(_0x3960ac(0x201)) / 0xc);
            if (_0x1a8756 === _0x83c588)
                break;
            else
                _0x43bddc['push'](_0x43bddc['shift']());
        } catch (_0x590b89) {
            _0x43bddc['push'](_0x43bddc['shift']());
        }
    }
}(a0_0x36c3, 0xa48d5));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0x1331() {
    var _0x594df3 = [
        '4ToPwtv',
        '61cdWyKM',
        '8332793SgCcJq',
        '54cFeBkQ',
        '48MngzmM',
        '18980axMPut',
        '414123UIveCs',
        '1932FYksBh',
        '1877368ELKpdD',
        '4558090XVFOWA',
        '12207377JkmFAL',
        '3656vPjGGz',
        '33WCfXzl'
    ];
    a0_0x1331 = function () {
        return _0x594df3;
    };
    return a0_0x1331();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
BlockRegistry[a0_0x286435(0x1fe)]('funnel_chart', builder({
    'name': _t('Funnel Chart'),
    'chart_type': 'funnel_chart',
    'render': render_block(_t('Funnel Chart'), icons[a0_0x286435(0x1f2)]),
    'default_option': {
        'title': { 'text': _t('Funnel') },
        'tooltip': {
            'trigger': 'item',
            'formatter': '{a} <br/>{b} : {c}%'
        },
        'legend': {
            'data': [
                _t('Show'),
                _t('Click'),
                _t('Visit'),
                _t('Inquiry'),
                _t('Order')
            ]
        },
        'series': [{
                'name': _t('Funnel'),
                'type': 'funnel',
                'left': '10%',
                'top': 0x3c,
                'bottom': 0x3c,
                'width': '80%',
                'min': 0x0,
                'max': 0x64,
                'minSize': '0%',
                'maxSize': '100%',
                'sort': 'descending',
                'gap': 0x2,
                'label': {
                    'show': !![],
                    'position': 'inside'
                },
                'labelLine': {
                    'length': 0xa,
                    'lineStyle': {
                        'width': 0x1,
                        'type': 'solid'
                    }
                },
                'itemStyle': {
                    'borderColor': '#fff',
                    'borderWidth': 0x1
                },
                'emphasis': { 'label': { 'fontSize': 0x14 } },
                'data': [
                    {
                        'value': 0x3c,
                        'name': _t('Visit')
                    },
                    {
                        'value': 0x28,
                        'name': _t('Inquiry')
                    },
                    {
                        'value': 0x14,
                        'name': _t('Order')
                    },
                    {
                        'value': 0x50,
                        'name': _t('Click')
                    },
                    {
                        'value': 0x64,
                        'name': _t('Show')
                    }
                ]
            }]
    },
    'traits': default_chart_trait,
    'content': { 'type': 'funnel_chart' },
    'category': _t('Chart'),
    'isComponent'(_0x46422e) {
        var _0x4851e2 = a0_0x286435;
        if (_0x46422e['classList'] && _0x46422e[_0x4851e2(0x1f5)][_0x4851e2(0x1fc)]('funnel_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_funnel_chart',
    'main_category': 'chart',
    'search_sensitive': !![],
    'enable_drill_down': !![]
}));
function a0_0x5c3c(_0xdc97bd, _0x3740af) {
    var _0x1331f6 = a0_0x1331();
    return a0_0x5c3c = function (_0x5c3c03, _0x257e60) {
        _0x5c3c03 = _0x5c3c03 - 0x9e;
        var _0x1e8175 = _0x1331f6[_0x5c3c03];
        return _0x1e8175;
    }, a0_0x5c3c(_0xdc97bd, _0x3740af);
}
function a0_0x27d3(_0x2f9321, _0x3b5711) {
    var _0x2d1496 = a0_0x36c3();
    return a0_0x27d3 = function (_0x1c3003, _0xceb0d8) {
        _0x1c3003 = _0x1c3003 - 0x1f2;
        var _0x376fe9 = _0x2d1496[_0x1c3003];
        return _0x376fe9;
    }, a0_0x27d3(_0x2f9321, _0x3b5711);
}
function a0_0x36c3() {
    var _0x538a7a = [
        '3314400mIFaSc',
        'add',
        '12Cmpngm',
        '1113kTMTpN',
        '12kyEaXU',
        'funnel_chart_svg',
        '6706773cOJIKM',
        '2559997SQqshj',
        'classList',
        '2664415yLAHPT',
        '4MwpQAC',
        '43274jbVXzb',
        '6RWZQFb',
        '1311240zmGxFD',
        '44288BwUiQu',
        'contains'
    ];
    return a0_0x36c3 = function () {
        return _0x538a7a;
    }, a0_0x36c3();
}