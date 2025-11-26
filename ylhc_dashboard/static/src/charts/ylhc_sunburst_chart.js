(function (_0x2c6595, _0xaf8540) {
    const _0x113a26 = a0_0x5c26, _0x61e1ba = _0x2c6595();
    while (!![]) {
        try {
            const _0x3a6a4b = -parseInt(_0x113a26(0x104)) / 0x1 * (-parseInt(_0x113a26(0xfc)) / 0x2) + parseInt(_0x113a26(0xfe)) / 0x3 + -parseInt(_0x113a26(0x101)) / 0x4 + -parseInt(_0x113a26(0x100)) / 0x5 + parseInt(_0x113a26(0x103)) / 0x6 + parseInt(_0x113a26(0x102)) / 0x7 + -parseInt(_0x113a26(0xff)) / 0x8 * (parseInt(_0x113a26(0xfd)) / 0x9);
            if (_0x3a6a4b === _0xaf8540)
                break;
            else
                _0x61e1ba['push'](_0x61e1ba['shift']());
        } catch (_0x393241) {
            _0x61e1ba['push'](_0x61e1ba['shift']());
        }
    }
}(a0_0x44c0, 0xa544f));
function a0_0x44c0() {
    const _0x5224e3 = [
        '4077056hqZafm',
        '3418114cAaeLo',
        '3005574DfKmxS',
        '674OkLZim',
        '2956mtvpyO',
        '1304712NCNbcg',
        '838548LDYpWo',
        '8vJspWN',
        '2118720UFmpuT'
    ];
    a0_0x44c0 = function () {
        return _0x5224e3;
    };
    return a0_0x44c0();
}
const a0_0x9e85af = a0_0x3ad5;
(function (_0x1aff3a, _0x3441d2) {
    const _0x51e347 = a0_0x3ad5, _0x14cdfc = _0x1aff3a();
    while (!![]) {
        try {
            const _0x4f9742 = -parseInt(_0x51e347(0x1bd)) / 0x1 * (-parseInt(_0x51e347(0x1c5)) / 0x2) + -parseInt(_0x51e347(0x1c0)) / 0x3 * (parseInt(_0x51e347(0x1bf)) / 0x4) + parseInt(_0x51e347(0x1c6)) / 0x5 * (-parseInt(_0x51e347(0x1bb)) / 0x6) + parseInt(_0x51e347(0x1c4)) / 0x7 * (parseInt(_0x51e347(0x1ba)) / 0x8) + -parseInt(_0x51e347(0x1c1)) / 0x9 + -parseInt(_0x51e347(0x1be)) / 0xa + parseInt(_0x51e347(0x1c2)) / 0xb;
            if (_0x4f9742 === _0x3441d2)
                break;
            else
                _0x14cdfc['push'](_0x14cdfc['shift']());
        } catch (_0x2fefdc) {
            _0x14cdfc['push'](_0x14cdfc['shift']());
        }
    }
}(a0_0x3e67, 0x3c86e));
function a0_0x3ad5(_0x335f35, _0x28f4bd) {
    const _0x417468 = a0_0x3e67();
    return a0_0x3ad5 = function (_0x37340d, _0x3db0a1) {
        _0x37340d = _0x37340d - 0x1b9;
        let _0x439199 = _0x417468[_0x37340d];
        return _0x439199;
    }, a0_0x3ad5(_0x335f35, _0x28f4bd);
}
function a0_0x5c26(_0x38ae9e, _0x334b87) {
    const _0x44c017 = a0_0x44c0();
    return a0_0x5c26 = function (_0x5c2625, _0x343ae4) {
        _0x5c2625 = _0x5c2625 - 0xfc;
        let _0x433312 = _0x44c017[_0x5c2625];
        return _0x433312;
    }, a0_0x5c26(_0x38ae9e, _0x334b87);
}
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { builder } from '@ylhc_dashboard_base/charts/ylhc_chart_util';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
import {
    render_block,
    default_chart_trait
} from '@ylhc_dashboard_base/charts/ylhc_chart_util';
function a0_0x3e67() {
    const _0x11f944 = [
        '1PIwXAr',
        '712840VtPxvD',
        '316eWQCKn',
        '9180KnXdKB',
        '184842FxSkSD',
        '3848548IqdYmB',
        'add',
        '604898forxZv',
        '222682ysYQWS',
        '5KUbuqk',
        'classList',
        '16WHTDxZ',
        '315342jyAklp',
        'sunburst_chart_svg'
    ];
    return a0_0x3e67 = function () {
        return _0x11f944;
    }, a0_0x3e67();
}
let data = [
    {
        'name': _t('Grandpa'),
        'children': [
            {
                'name': _t('Uncle Leo'),
                'value': 0xf,
                'children': [
                    {
                        'name': _t('Cousin Jack'),
                        'value': 0x2
                    },
                    {
                        'name': _t('Cousin Mary'),
                        'value': 0x5,
                        'children': [{
                                'name': _t('Jackson'),
                                'value': 0x2
                            }]
                    },
                    {
                        'name': _t('Cousin Ben'),
                        'value': 0x4
                    }
                ]
            },
            {
                'name': _t('Father'),
                'value': 0xa,
                'children': [
                    {
                        'name': _t('Me'),
                        'value': 0x5
                    },
                    {
                        'name': _t('Brother Peter'),
                        'value': 0x1
                    }
                ]
            }
        ]
    },
    {
        'name': _t('Nancy'),
        'children': [{
                'name': _t('Uncle Nike'),
                'children': [
                    {
                        'name': _t('Cousin Betty'),
                        'value': 0x1
                    },
                    {
                        'name': _t('Cousin Jenny'),
                        'value': 0x2
                    }
                ]
            }]
    }
];
BlockRegistry[a0_0x9e85af(0x1c3)]('sunburst', builder({
    'name': _t('Sunburst Chart'),
    'chart_type': 'sunburst_chart',
    'render': render_block(_t('Sunburst Chart'), icons[a0_0x9e85af(0x1bc)]),
    'default_option': {
        'series': {
            'type': 'sunburst',
            'data': data,
            'radius': [
                0x0,
                '90%'
            ],
            'label': { 'rotate': 'radial' }
        }
    },
    'traits': default_chart_trait,
    'content': { 'type': 'sunburst_chart' },
    'category': _t('Chart'),
    'isComponent'(_0x4cdd75) {
        const _0x497c6f = a0_0x9e85af;
        if (_0x4cdd75[_0x497c6f(0x1b9)] && _0x4cdd75[_0x497c6f(0x1b9)]['contains']('sunburst_chart'))
            return !![];
        return ![];
    },
    'default_template': 'ylhc_dashboard.block_simple_sunburst',
    'main_category': 'chart',
    'block_category': 'sunburst chart',
    'search_sensitive': !![],
    'enable_drill_down': ![]
}));