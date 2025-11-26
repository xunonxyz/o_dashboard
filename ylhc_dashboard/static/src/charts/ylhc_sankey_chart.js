(function (_0xcea8f2, _0x479d51) {
    var _0x1a16e2 = a0_0x58de, _0x4ec8fa = _0xcea8f2();
    while (!![]) {
        try {
            var _0x120343 = -parseInt(_0x1a16e2(0x6a)) / 0x1 * (-parseInt(_0x1a16e2(0x6e)) / 0x2) + parseInt(_0x1a16e2(0x6c)) / 0x3 + -parseInt(_0x1a16e2(0x65)) / 0x4 * (-parseInt(_0x1a16e2(0x67)) / 0x5) + -parseInt(_0x1a16e2(0x68)) / 0x6 + parseInt(_0x1a16e2(0x64)) / 0x7 * (-parseInt(_0x1a16e2(0x69)) / 0x8) + -parseInt(_0x1a16e2(0x66)) / 0x9 * (-parseInt(_0x1a16e2(0x6d)) / 0xa) + -parseInt(_0x1a16e2(0x6f)) / 0xb * (-parseInt(_0x1a16e2(0x6b)) / 0xc);
            if (_0x120343 === _0x479d51)
                break;
            else
                _0x4ec8fa['push'](_0x4ec8fa['shift']());
        } catch (_0x1e285f) {
            _0x4ec8fa['push'](_0x4ec8fa['shift']());
        }
    }
}(a0_0x3aa4, 0xb1647));
function a0_0x4dae() {
    var _0x327fcf = [
        '628338htrdfu',
        '99378JUEIIS',
        '14630990BByJwn',
        '1934412AAJhoW',
        '585916RsixAp',
        'contains',
        '2859101mwDTQq',
        '33rhZPhY',
        'classList',
        '488UITuXx',
        '216DCfrZj',
        '5efuJyg'
    ];
    return a0_0x4dae = function () {
        return _0x327fcf;
    }, a0_0x4dae();
}
(function (_0x12c9ef, _0x324a54) {
    var _0xc8c81e = a0_0x1039, _0x1d7384 = _0x12c9ef();
    while (!![]) {
        try {
            var _0x3f8b04 = -parseInt(_0xc8c81e(0x193)) / 0x1 + parseInt(_0xc8c81e(0x18c)) / 0x2 * (-parseInt(_0xc8c81e(0x18a)) / 0x3) + -parseInt(_0xc8c81e(0x192)) / 0x4 + parseInt(_0xc8c81e(0x18e)) / 0x5 * (-parseInt(_0xc8c81e(0x18f)) / 0x6) + parseInt(_0xc8c81e(0x189)) / 0x7 + parseInt(_0xc8c81e(0x18d)) / 0x8 * (-parseInt(_0xc8c81e(0x190)) / 0x9) + parseInt(_0xc8c81e(0x191)) / 0xa;
            if (_0x3f8b04 === _0x324a54)
                break;
            else
                _0x1d7384['push'](_0x1d7384['shift']());
        } catch (_0x1d5f4f) {
            _0x1d7384['push'](_0x1d7384['shift']());
        }
    }
}(a0_0x4dae, 0x60cc2));
function a0_0x58de(_0x23ccda, _0x5d6501) {
    var _0x3aa474 = a0_0x3aa4();
    return a0_0x58de = function (_0x58deb5, _0x1eb145) {
        _0x58deb5 = _0x58deb5 - 0x64;
        var _0x119ac7 = _0x3aa474[_0x58deb5];
        return _0x119ac7;
    }, a0_0x58de(_0x23ccda, _0x5d6501);
}
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0x3aa4() {
    var _0x4f8f34 = [
        '632484HvOWLR',
        '1775271jxVYuo',
        '83530wvzgxe',
        '14ZIOXeE',
        '33EfXuXj',
        '98PivtVv',
        '19532MIOvko',
        '495cJnQUx',
        '580TogApf',
        '6714438uuaOtc',
        '492904ofcjhf',
        '133219Bowdwm'
    ];
    a0_0x3aa4 = function () {
        return _0x4f8f34;
    };
    return a0_0x3aa4();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
function a0_0x1039(_0x36e99d, _0x3e9432) {
    var _0x346d60 = a0_0x4dae();
    return a0_0x1039 = function (_0x1bf0d6, _0x5b3213) {
        _0x1bf0d6 = _0x1bf0d6 - 0x188;
        var _0x36c7f2 = _0x346d60[_0x1bf0d6];
        return _0x36c7f2;
    }, a0_0x1039(_0x36e99d, _0x3e9432);
}
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
BlockRegistry['add']('sankey', builder({
    'name': _t('Sankey Chart'),
    'chart_type': 'sankey_chart',
    'render': render_block(_t('Sankey Chart'), icons['sankey_chart_svg']),
    'default_option': {
        'series': {
            'type': 'sankey',
            'layout': 'none',
            'emphasis': { 'focus': 'adjacency' },
            'data': [
                { 'name': 'a' },
                { 'name': 'b' },
                { 'name': 'a1' },
                { 'name': 'a2' },
                { 'name': 'b1' },
                { 'name': 'c' }
            ],
            'links': [
                {
                    'source': 'a',
                    'target': 'a1',
                    'value': 0x5
                },
                {
                    'source': 'a',
                    'target': 'a2',
                    'value': 0x3
                },
                {
                    'source': 'b',
                    'target': 'b1',
                    'value': 0x8
                },
                {
                    'source': 'a',
                    'target': 'b1',
                    'value': 0x3
                },
                {
                    'source': 'b1',
                    'target': 'a1',
                    'value': 0x1
                },
                {
                    'source': 'b1',
                    'target': 'c',
                    'value': 0x2
                }
            ]
        }
    },
    'traits': default_chart_trait,
    'content': { 'type': 'sankey_chart' },
    'category': _t('Chart'),
    'isComponent'(_0x4a646e) {
        var _0x4eff48 = a0_0x1039;
        if (_0x4a646e[_0x4eff48(0x18b)] && _0x4a646e[_0x4eff48(0x18b)][_0x4eff48(0x188)]('sankey_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_sankey',
    'main_category': 'chart',
    'block_category': 'sankey chart',
    'search_sensitive': !![],
    'enable_drill_down': ![]
}));