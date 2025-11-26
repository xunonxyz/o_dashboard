function a0_0x3994() {
    const _0x310628 = [
        'unshift',
        'QWebBlockView',
        'get',
        '8IufPtU',
        'on_card_style_change',
        '18IhNCzC',
        'split',
        '1308848qpaSZO',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>',
        'BlockManager',
        '84834oqnsST',
        '7207008tSIPbr',
        '6877332WiJNPq',
        'push',
        'classList',
        'traits',
        'setClass',
        '4238636lmywHq',
        '5PhWxXE',
        'model',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        'filter',
        'DomComponents',
        'card_svg',
        'QWebBlockModel',
        'add',
        'defaults',
        '6559860plxFZS',
        'isComponent',
        '458373msYcEb',
        'listenTo',
        'getAttributes'
    ];
    a0_0x3994 = function () {
        return _0x310628;
    };
    return a0_0x3994();
}
const a0_0x6eb645 = a0_0x1784;
(function (_0x2debc8, _0x365608) {
    const _0x3efe66 = a0_0x1784, _0x2b450 = _0x2debc8();
    while (!![]) {
        try {
            const _0x1cd4d7 = parseInt(_0x3efe66(0x127)) / 0x1 + -parseInt(_0x3efe66(0x125)) / 0x2 * (-parseInt(_0x3efe66(0x11d)) / 0x3) + parseInt(_0x3efe66(0x131)) / 0x4 * (-parseInt(_0x3efe66(0x132)) / 0x5) + -parseInt(_0x3efe66(0x12b)) / 0x6 + parseInt(_0x3efe66(0x12c)) / 0x7 + parseInt(_0x3efe66(0x123)) / 0x8 * (-parseInt(_0x3efe66(0x12a)) / 0x9) + -parseInt(_0x3efe66(0x11b)) / 0xa;
            if (_0x1cd4d7 === _0x365608)
                break;
            else
                _0x2b450['push'](_0x2b450['shift']());
        } catch (_0xb6d303) {
            _0x2b450['push'](_0x2b450['shift']());
        }
    }
}(a0_0x3994, 0xb4b6c));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
function a0_0x1784(_0x985ed4, _0xe31007) {
    const _0x3994e1 = a0_0x3994();
    return a0_0x1784 = function (_0x178477, _0x1e35ad) {
        _0x178477 = _0x178477 - 0x11b;
        let _0x273f04 = _0x3994e1[_0x178477];
        return _0x273f04;
    }, a0_0x1784(_0x985ed4, _0xe31007);
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock[a0_0x6eb645(0x138)], QWebBlockView = QWebBlock[a0_0x6eb645(0x121)];
export function builder(_0x114ad3, _0x12b4aa) {
    const _0x4b6c92 = a0_0x6eb645, _0x287779 = _0x114ad3[_0x4b6c92(0x136)];
    _0x114ad3[_0x4b6c92(0x129)][_0x4b6c92(0x139)]('empty_card', {
        'label': _t('Card'),
        'category': _t('Basic'),
        'select': !![],
        'render': () => {
            const _0x138350 = _0x4b6c92;
            return _0x138350(0x128) + icons[_0x138350(0x137)] + _0x138350(0x134) + _t('Card') + '</div></div>';
        },
        'content': { 'type': 'card' }
    });
    class _0x39f8e5 extends QWebBlockModel {
        get ['defaults']() {
            const _0x5eb8b6 = _0x4b6c92;
            return {
                ...super[_0x5eb8b6(0x13a)],
                'name': _t('Card'),
                'classes': ['card'],
                'attributes': {},
                'template_category': 'empty_card',
                'block_category': 'empty_card',
                'search_sensitive': ![],
                'auto_load_config': ![],
                'load_config_async': ![],
                'dynamic_default_template': !![],
                'disable_children': ![],
                'fetch_data': ![],
                'has_script': ![],
                'toolbar_config': { 'edit_config': ![] },
                'resizable': !![],
                'initStyle': {
                    'normal': {
                        'min-height': '10px',
                        'min-width': '10px'
                    },
                    'dragMode': {
                        'width': '400px',
                        'height': '300px'
                    }
                },
                'traits': [...super['defaults'][_0x5eb8b6(0x12f)]]
            };
        }
        static [_0x4b6c92(0x11c)](_0x4dff2c) {
            const _0x3f5c52 = _0x4b6c92;
            if (_0x4dff2c && _0x4dff2c[_0x3f5c52(0x12e)] && _0x4dff2c[_0x3f5c52(0x12e)]['contains']('card'))
                return { 'type': 'card' };
        }
    }
    class _0x3eae88 extends QWebBlockView {
        constructor() {
            const _0xf2debd = _0x4b6c92;
            super(...arguments), this[_0xf2debd(0x11e)](this[_0xf2debd(0x133)], 'change:attributes:card_style', this[_0xf2debd(0x124)]);
        }
        ['on_card_style_change']() {
            const _0x3a2d99 = _0x4b6c92, _0xeefb87 = this[_0x3a2d99(0x133)][_0x3a2d99(0x11f)]('card_style')['card_style'] || 'card';
            let _0x16edac = this[_0x3a2d99(0x133)];
            const _0x19e7ad = _0x16edac[_0x3a2d99(0x122)]('classes')[_0x3a2d99(0x135)](_0x41bef8 => {
                const _0x52c56a = _0x3a2d99;
                return !_0x41bef8[_0x52c56a(0x122)]('name')['startsWith']('card');
            });
            _0x19e7ad[_0x3a2d99(0x12d)](..._0xeefb87[_0x3a2d99(0x126)](' ')), _0x16edac[_0x3a2d99(0x130)](_0x19e7ad);
        }
    }
    _0x287779['componentTypes'][_0x4b6c92(0x120)]({
        'id': 'card',
        'model': _0x39f8e5,
        'view': _0x3eae88
    });
}
BlockRegistry[a0_0x6eb645(0x139)]('empty_card', builder);