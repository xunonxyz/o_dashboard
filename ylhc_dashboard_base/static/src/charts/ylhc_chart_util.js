(function (_0x53d4ed, _0x553dbf) {
    const _0x58fee5 = a0_0x2262, _0x2b5faf = _0x53d4ed();
    while (!![]) {
        try {
            const _0x377b00 = -parseInt(_0x58fee5(0x180)) / 0x1 + parseInt(_0x58fee5(0x185)) / 0x2 + -parseInt(_0x58fee5(0x183)) / 0x3 + parseInt(_0x58fee5(0x17e)) / 0x4 + -parseInt(_0x58fee5(0x17d)) / 0x5 * (parseInt(_0x58fee5(0x17c)) / 0x6) + parseInt(_0x58fee5(0x188)) / 0x7 + parseInt(_0x58fee5(0x187)) / 0x8 * (-parseInt(_0x58fee5(0x17f)) / 0x9);
            if (_0x377b00 === _0x553dbf)
                break;
            else
                _0x2b5faf['push'](_0x2b5faf['shift']());
        } catch (_0x1bcadd) {
            _0x2b5faf['push'](_0x2b5faf['shift']());
        }
    }
}(a0_0x308a, 0x5ae67));
import {
    ChartModel,
    ChartView
} from './ylhc_chart_base';
import { _t } from '@web/core/l10n/translation';
function a0_0x2262(_0x52b191, _0x29a7b3) {
    const _0x308a00 = a0_0x308a();
    return a0_0x2262 = function (_0x2262d2, _0x1bb558) {
        _0x2262d2 = _0x2262d2 - 0x177;
        let _0x271bbe = _0x308a00[_0x2262d2];
        return _0x271bbe;
    }, a0_0x2262(_0x52b191, _0x29a7b3);
}
export let render_block = (_0x212fe8, _0x5df38d) => {
    return () => {
        const _0x1ba7c2 = a0_0x2262;
        return _0x1ba7c2(0x18e) + _0x5df38d + _0x1ba7c2(0x18a) + _0x212fe8 + _0x1ba7c2(0x17b);
    };
};
export let default_chart_trait = [];
export const builder = function (_0x2a7a51) {
    return (_0x25764b, _0x4fc705 = {}) => {
        const _0x4d7c21 = a0_0x2262;
        let _0x3066c7 = _0x25764b[_0x4d7c21(0x18f)];
        _0x25764b[_0x4d7c21(0x189)]['add'](_0x2a7a51[_0x4d7c21(0x184)], {
            'label': _0x2a7a51[_0x4d7c21(0x179)],
            'category': _t('Charts'),
            'select': !![],
            'render': _0x2a7a51[_0x4d7c21(0x17a)],
            'content': _0x2a7a51[_0x4d7c21(0x18d)]
        });
        class _0x80ec87 extends ChartModel {
            get [_0x4d7c21(0x18c)]() {
                const _0x267ed2 = _0x4d7c21;
                return {
                    ...super[_0x267ed2(0x18c)],
                    'classes': [
                        'ylhc_chart',
                        _0x2a7a51[_0x267ed2(0x182)]
                    ],
                    'attributes': {
                        'config_id': undefined,
                        'chart_type': _0x2a7a51[_0x267ed2(0x182)]
                    },
                    'droppable': ![],
                    'resizable': !![],
                    'default_option': _0x2a7a51['default_option'],
                    'default_template': _0x2a7a51[_0x267ed2(0x18b)],
                    'block_category': _0x2a7a51['block_category'],
                    'search_sensitive': _0x2a7a51[_0x267ed2(0x178)],
                    'enable_drill_down': _0x2a7a51['enable_drill_down'] || ![],
                    'traits': [
                        'id',
                        ...ChartModel[_0x267ed2(0x190)][_0x267ed2(0x18c)][_0x267ed2(0x186)],
                        ..._0x2a7a51[_0x267ed2(0x186)],
                        {
                            'type': 'option_trait',
                            'name': 'option_trait',
                            'label': 'Block Settings',
                            'model': 'ylhc_dashboard.chart_config',
                            'form_view_ref': 'ylhc_dashboard.chart_config_form',
                            'context': {},
                            'changeProp': 0x1
                        }
                    ]
                };
            }
            static [_0x4d7c21(0x191)](_0x5179f1) {
                const _0x480411 = _0x4d7c21;
                return _0x2a7a51[_0x480411(0x191)](_0x5179f1);
            }
        }
        class _0x393892 extends ChartView {
            get [_0x4d7c21(0x177)]() {
                return { ..._0x2a7a51 };
            }
        }
        _0x3066c7[_0x4d7c21(0x181)]['unshift']({
            'id': _0x2a7a51['chart_type'],
            'model': _0x80ec87,
            'view': _0x393892
        });
    };
};
function a0_0x308a() {
    const _0x3a1364 = [
        '1396995hjoZjT',
        '2560380lHDnMx',
        '9KmflYS',
        '519744hfuiOw',
        'componentTypes',
        'chart_type',
        '1942161vuBiyy',
        'type',
        '1212460WtcTIr',
        'traits',
        '501272zzBKrl',
        '4446337lgNVGl',
        'BlockManager',
        '</div><div\x20class=\x27anita-block-label\x27>',
        'default_template',
        'defaults',
        'content',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>',
        'DomComponents',
        'prototype',
        'isComponent',
        'chart_info',
        'search_sensitive',
        'label',
        'render',
        '</div></div>',
        '6vRRfIK'
    ];
    a0_0x308a = function () {
        return _0x3a1364;
    };
    return a0_0x308a();
}