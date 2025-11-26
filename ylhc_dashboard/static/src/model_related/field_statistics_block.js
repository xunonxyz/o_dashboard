const a0_0x2d90fa = a0_0x4d4f;
(function (_0x48f07b, _0x4f1048) {
    const _0x1ca1e5 = a0_0x4d4f, _0x574d0a = _0x48f07b();
    while (!![]) {
        try {
            const _0x2efa6c = parseInt(_0x1ca1e5(0x111)) / 0x1 + -parseInt(_0x1ca1e5(0x10d)) / 0x2 + parseInt(_0x1ca1e5(0xf8)) / 0x3 * (parseInt(_0x1ca1e5(0x113)) / 0x4) + parseInt(_0x1ca1e5(0xfc)) / 0x5 * (parseInt(_0x1ca1e5(0xea)) / 0x6) + -parseInt(_0x1ca1e5(0xfd)) / 0x7 + -parseInt(_0x1ca1e5(0xf4)) / 0x8 * (-parseInt(_0x1ca1e5(0x100)) / 0x9) + parseInt(_0x1ca1e5(0x105)) / 0xa * (-parseInt(_0x1ca1e5(0x108)) / 0xb);
            if (_0x2efa6c === _0x4f1048)
                break;
            else
                _0x574d0a['push'](_0x574d0a['shift']());
        } catch (_0x7d70cb) {
            _0x574d0a['push'](_0x574d0a['shift']());
        }
    }
}(a0_0x1d52, 0x2cb2b));
import { renderToString } from '@web/core/utils/render';
function a0_0x4d4f(_0x45b6d9, _0x37536d) {
    const _0x1d52bc = a0_0x1d52();
    return a0_0x4d4f = function (_0x4d4f44, _0x26380a) {
        _0x4d4f44 = _0x4d4f44 - 0xe8;
        let _0x18f94c = _0x1d52bc[_0x4d4f44];
        return _0x18f94c;
    }, a0_0x4d4f(_0x45b6d9, _0x37536d);
}
function a0_0x1d52() {
    const _0x190714 = [
        'contains',
        '30aSPKTO',
        'set_custom_props',
        'statistics',
        'innerHTML',
        '95RKsoFV',
        '924077AVLOay',
        'classList',
        'BaseView',
        '9BKScIV',
        'field_id',
        'get_widget',
        '</div><div\x20class=\x27anita-block-label\x27>',
        'listenTo',
        '20DHNAhq',
        '_onchange_res_model_id',
        'init',
        '2113485yLWAhi',
        'addType',
        'set',
        'res_model_id',
        '_onchange_config',
        '605940BSZOJK',
        'getTrait',
        'defaults',
        'addAttributes',
        '336879UNjjuF',
        'events',
        '118348RvqMjJ',
        '_rpc',
        'tagName',
        '</div></div>',
        '34962FRROOy',
        'BlockManager',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>',
        'save_config',
        'render',
        'model',
        'update_template',
        'isComponent',
        'get',
        'add',
        '2070976kZuala',
        '_onchange_template',
        'DomComponents'
    ];
    a0_0x1d52 = function () {
        return _0x190714;
    };
    return a0_0x1d52();
}
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { BlockBase } from '@ylhc_dashboard_base/ylhc_block_base';
import { _t } from '@web/core/l10n/translation';
const BaseModel = BlockBase['BaseModel'], BaseView = BlockBase[a0_0x2d90fa(0xff)];
class FieldStatisticsModel extends BaseModel {
    constructor() {
        const _0x219465 = a0_0x2d90fa;
        super(...arguments);
        let _0x24ee47 = this['get']('attributes')[_0x219465(0x10b)];
        _0x24ee47 && this[_0x219465(0x10e)]('field_id')[_0x219465(0x10a)]('domain', [[
                'model_id',
                '=',
                _0x24ee47
            ]]);
    }
    get [a0_0x2d90fa(0x10f)]() {
        const _0x56e143 = a0_0x2d90fa;
        return {
            ...super[_0x56e143(0x10f)],
            'name': _t('Field Statistics'),
            'classes': ['field_statistics'],
            'attributes': {},
            'traits': [
                {
                    'name': 'res_model_id',
                    'type': 'many2one',
                    'res_model': 'ir.model'
                },
                {
                    'name': 'field_id',
                    'type': 'many2one',
                    'res_model': 'ir.model.fields',
                    'domain': []
                },
                {
                    'name': 'statistics',
                    'type': 'select',
                    'options': [
                        {
                            'value': 'count',
                            'name': _t('Count')
                        },
                        {
                            'value': 'sum',
                            'name': _t('Sum')
                        },
                        {
                            'value': 'avg',
                            'name': _t('Average')
                        },
                        {
                            'value': 'min',
                            'name': _t('Min')
                        },
                        {
                            'value': 'max',
                            'name': _t('Max')
                        }
                    ]
                },
                {
                    'name': 'template',
                    'type': 'text',
                    'changeProp': 0x1
                }
            ]
        };
    }
    ['get_custom_props']() {
        const _0x2ee134 = a0_0x2d90fa;
        return { 'template': this[_0x2ee134(0xf2)]('template') };
    }
    [a0_0x2d90fa(0xf9)](_0x5e167c) {
        this['set']('template', _0x5e167c['template'] || {});
    }
    static [a0_0x2d90fa(0xf1)](_0x4f0adf) {
        const _0x3d5be9 = a0_0x2d90fa;
        if (_0x4f0adf && _0x4f0adf[_0x3d5be9(0xfe)] && _0x4f0adf[_0x3d5be9(0xfe)][_0x3d5be9(0xf7)]('field_statistics'))
            return { 'type': 'field_statistics' };
    }
}
class FieldStatisticsView extends BaseView {
    constructor(_0xb8de70) {
        const _0x45bb36 = a0_0x2d90fa;
        super(_0xb8de70), this[_0x45bb36(0xe8)] = 'span', this[_0x45bb36(0x112)] = {};
    }
    ['init']() {
        const _0x1cf5a6 = a0_0x2d90fa;
        super[_0x1cf5a6(0x107)](...arguments), this['listenTo'](this['model'], 'change:attributes:res_model_id', this['_onchange_res_model_id']), this[_0x1cf5a6(0x104)](this[_0x1cf5a6(0xef)], 'change:attributes:field_id', this[_0x1cf5a6(0x10c)]), this[_0x1cf5a6(0x104)](this[_0x1cf5a6(0xef)], 'change:attributes:statistics', this['_onchange_config']), this[_0x1cf5a6(0x104)](this[_0x1cf5a6(0xef)], 'change:template', this['_onchange_template']), this[_0x1cf5a6(0x104)](this[_0x1cf5a6(0xef)], 'change:val', this[_0x1cf5a6(0xee)]), this[_0x1cf5a6(0x10c)](![]);
    }
    [a0_0x2d90fa(0xf5)]() {
        const _0x2dc58d = a0_0x2d90fa;
        this[_0x2dc58d(0xef)][_0x2dc58d(0xed)](), this[_0x2dc58d(0xee)]();
    }
    [a0_0x2d90fa(0x106)]() {
        const _0x39b65e = a0_0x2d90fa;
        let _0x1bae04 = this[_0x39b65e(0xef)][_0x39b65e(0xf2)]('attributes')[_0x39b65e(0x10b)], _0x580f9a = this[_0x39b65e(0xef)][_0x39b65e(0xf2)]('attributes')[_0x39b65e(0x101)];
        _0x1bae04 ? this[_0x39b65e(0xef)][_0x39b65e(0x10e)]('field_id')['set']('domain', [[
                'model_id',
                '=',
                _0x1bae04
            ]]) : this[_0x39b65e(0xef)][_0x39b65e(0x10e)]('field_id')[_0x39b65e(0x10a)]('domain', [[
                'model_id',
                '=',
                0x0
            ]]), this['model'][_0x39b65e(0x110)]({ 'field_id': null }), _0x580f9a && _0x1bae04 && this['_onchange_config']();
    }
    ['_onchange_config'](_0x500e69 = !![]) {
        const _0x3947dc = a0_0x2d90fa;
        let _0x4160d1 = this[_0x3947dc(0xef)]['get']('attributes')[_0x3947dc(0x10b)], _0xc8074e = this[_0x3947dc(0xef)][_0x3947dc(0xf2)]('attributes')[_0x3947dc(0x101)], _0x43b8f3 = this['model']['get']('attributes')[_0x3947dc(0xfa)];
        if (_0x4160d1 && _0xc8074e && _0x43b8f3) {
            _0x500e69 && this['model'][_0x3947dc(0xed)]();
            let _0xa68934 = this[_0x3947dc(0x102)]();
            _0xa68934[_0x3947dc(0x114)]({
                'model': 'ylhc_dashboard.dashboard',
                'method': 'get_model_field_statistics',
                'args': [
                    _0x4160d1,
                    _0xc8074e,
                    _0x43b8f3
                ]
            })['then'](_0xc624c7 => {
                const _0x283a6a = _0x3947dc;
                this['model'][_0x283a6a(0x10a)]('val', _0xc624c7);
            });
        }
    }
    [a0_0x2d90fa(0xee)](..._0x3d9354) {
        const _0x98c3ac = a0_0x2d90fa;
        super[_0x98c3ac(0xee)](..._0x3d9354);
        let _0x46ae99 = this['model'][_0x98c3ac(0xf2)]('val'), _0xe8bf9 = this[_0x98c3ac(0xef)][_0x98c3ac(0xf2)]('template');
        if (_0x46ae99) {
            this[_0x98c3ac(0xf0)]();
            let _0x164e9d = qweb[_0x98c3ac(0xee)](this['get_block_id'](), {
                'val': _0x46ae99,
                'view': this
            });
            this['el'][_0x98c3ac(0xfb)] = _0x164e9d;
        } else
            this['el'][_0x98c3ac(0xfb)] = 'null';
        return this;
    }
}
function builder(_0x258e98, _0x1b3535) {
    const _0x115e31 = a0_0x2d90fa, _0xf74c54 = _0x258e98[_0x115e31(0xf6)];
    _0x258e98[_0x115e31(0xeb)][_0x115e31(0xf3)]('field_statistics', {
        'label': _t('Field Statistics'),
        'category': _t('Statistics'),
        'select': !![],
        'render': () => {
            const _0x1a7d0c = _0x115e31;
            return _0x1a7d0c(0xec) + icons['statistics'] + _0x1a7d0c(0x103) + _t('Field Statistics') + _0x1a7d0c(0xe9);
        },
        'content': { 'type': 'field_statistics' }
    }), _0xf74c54[_0x115e31(0x109)]('field_statistics', {
        'model': FieldStatisticsModel,
        'view': FieldStatisticsView
    });
}
BlockRegistry[a0_0x2d90fa(0xf3)]('field_statistics', builder);