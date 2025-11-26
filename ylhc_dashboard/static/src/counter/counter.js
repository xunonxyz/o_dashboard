function a0_0x209d(_0x1f996, _0x36b05e) {
    const _0x3f166b = a0_0x3f16();
    return a0_0x209d = function (_0x209d85, _0x126f80) {
        _0x209d85 = _0x209d85 - 0xb2;
        let _0x40bb16 = _0x3f166b[_0x209d85];
        return _0x40bb16;
    }, a0_0x209d(_0x1f996, _0x36b05e);
}
const a0_0x534122 = a0_0x209d;
(function (_0x13d161, _0x180a1a) {
    const _0xf25996 = a0_0x209d, _0x3758a1 = _0x13d161();
    while (!![]) {
        try {
            const _0x1306fb = parseInt(_0xf25996(0xc2)) / 0x1 + -parseInt(_0xf25996(0xb2)) / 0x2 + parseInt(_0xf25996(0xc5)) / 0x3 * (-parseInt(_0xf25996(0xc3)) / 0x4) + parseInt(_0xf25996(0xb3)) / 0x5 + parseInt(_0xf25996(0xb5)) / 0x6 * (parseInt(_0xf25996(0xc6)) / 0x7) + parseInt(_0xf25996(0xb7)) / 0x8 + parseInt(_0xf25996(0xc8)) / 0x9 * (-parseInt(_0xf25996(0xc7)) / 0xa);
            if (_0x1306fb === _0x180a1a)
                break;
            else
                _0x3758a1['push'](_0x3758a1['shift']());
        } catch (_0x46a603) {
            _0x3758a1['push'](_0x3758a1['shift']());
        }
    }
}(a0_0x3f16, 0x5b50b));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x3f16() {
    const _0x114e4c = [
        '1218PFlhnz',
        'BlockManager',
        '4628368KKcXJu',
        'classList',
        'init',
        'DomComponents',
        'QWebBlockView',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        '</div></div>',
        'addType',
        'defaults',
        'counter_svg',
        '506737RhnpDZ',
        '720UFkbvA',
        'QWebBlockModel',
        '7725ORCOWd',
        '24227UzEHXe',
        '1770hFJohZ',
        '54189msQkzO',
        '407704jsUkNE',
        '1596150yImZKd',
        'add'
    ];
    a0_0x3f16 = function () {
        return _0x114e4c;
    };
    return a0_0x3f16();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock[a0_0x534122(0xc4)], QWebBlockView = QWebBlock[a0_0x534122(0xbb)];
function builder(_0x1bfffa, _0x1bdb43) {
    const _0x5946d5 = a0_0x534122, _0x3e27a8 = _0x1bfffa[_0x5946d5(0xba)];
    _0x1bfffa[_0x5946d5(0xb6)][_0x5946d5(0xb4)]('counter', {
        'label': _t('Counter'),
        'category': _t('Counter & Timer'),
        'select': !![],
        'render': () => {
            const _0x93a9c5 = _0x5946d5;
            return _0x93a9c5(0xbc) + icons[_0x93a9c5(0xc1)] + _0x93a9c5(0xbd) + _t('Counter') + _0x93a9c5(0xbe);
        },
        'content': { 'type': 'counter' }
    });
    class _0x5d44ba extends QWebBlockModel {
        get [_0x5946d5(0xc0)]() {
            const _0x42fc80 = _0x5946d5;
            return {
                ...super[_0x42fc80(0xc0)],
                'name': _t('Counter'),
                'classes': ['ylhc_counter'],
                'attributes': {},
                'default_template': 'ylhc_dashboard.counter_style_one',
                'template_category': 'Counter & Timer',
                'block_category': 'counter',
                'search_sensitive': !![],
                'load_config_async': ![],
                'disable_children': !![]
            };
        }
        static ['isComponent'](_0x49df31) {
            const _0x44741b = _0x5946d5;
            if (_0x49df31 && _0x49df31[_0x44741b(0xb8)] && _0x49df31[_0x44741b(0xb8)]['contains']('ylhc_counter'))
                return { 'type': 'counter' };
        }
    }
    class _0x57e5be extends QWebBlockView {
        [_0x5946d5(0xb9)]() {
            const _0x2f3310 = _0x5946d5;
            super[_0x2f3310(0xb9)]();
        }
    }
    _0x3e27a8[_0x5946d5(0xbf)]('counter', {
        'model': _0x5d44ba,
        'view': _0x57e5be
    });
}
BlockRegistry['add']('counter', builder);