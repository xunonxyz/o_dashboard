const a0_0x4b47ba = a0_0xfcf6;
(function (_0x579f0c, _0x3578fe) {
    const _0x1920dd = a0_0xfcf6, _0x2c08d8 = _0x579f0c();
    while (!![]) {
        try {
            const _0x4608ef = parseInt(_0x1920dd(0x11b)) / 0x1 * (-parseInt(_0x1920dd(0x119)) / 0x2) + parseInt(_0x1920dd(0x104)) / 0x3 + parseInt(_0x1920dd(0x10f)) / 0x4 + -parseInt(_0x1920dd(0x10b)) / 0x5 + -parseInt(_0x1920dd(0x118)) / 0x6 * (-parseInt(_0x1920dd(0x10e)) / 0x7) + -parseInt(_0x1920dd(0x115)) / 0x8 * (parseInt(_0x1920dd(0x11f)) / 0x9) + parseInt(_0x1920dd(0x11a)) / 0xa * (-parseInt(_0x1920dd(0xfd)) / 0xb);
            if (_0x4608ef === _0x3578fe)
                break;
            else
                _0x2c08d8['push'](_0x2c08d8['shift']());
        } catch (_0x3ea1f2) {
            _0x2c08d8['push'](_0x2c08d8['shift']());
        }
    }
}(a0_0x4b73, 0x43ca9));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0xfcf6(_0x217745, _0xd382e1) {
    const _0x4b73a9 = a0_0x4b73();
    return a0_0xfcf6 = function (_0xfcf637, _0x542f9d) {
        _0xfcf637 = _0xfcf637 - 0xf6;
        let _0x8ee5e9 = _0x4b73a9[_0xfcf637];
        return _0x8ee5e9;
    }, a0_0xfcf6(_0x217745, _0xd382e1);
}
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
function a0_0x4b73() {
    const _0x5092b4 = [
        '</div></div>',
        'innerHTML',
        'DomComponents',
        'add_custom_style',
        'wrap_style',
        '943731OqCwRg',
        '$el',
        'QWebBlockModel',
        'removeChild',
        'custom_script_svg',
        'map',
        'split',
        '1800600GRxwCi',
        'ccid',
        'data',
        '1799fajJhp',
        '1841508YtHQvZ',
        'style_',
        'styleSheet',
        'getElementsByTagName',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        'remove',
        '304VrZdGh',
        'render',
        'QWebBlockView',
        '10506QwkxIQ',
        '520978azsfVO',
        '7710haPZcm',
        '1Ruqsig',
        'contains',
        'startsWith',
        'add',
        '72441aiWyAu',
        'classList',
        'BlockManager',
        'model',
        'trim',
        'replace',
        'createElement',
        'remove_custom_style',
        'getWrapper',
        'cssText',
        'appendChild',
        'addType',
        '297prlJgG',
        'getElementById'
    ];
    a0_0x4b73 = function () {
        return _0x5092b4;
    };
    return a0_0x4b73();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock[a0_0x4b47ba(0x106)], QWebBlockView = QWebBlock[a0_0x4b47ba(0x117)];
export function builder(_0x5c5e88, _0xc2ee09) {
    const _0x4a1660 = a0_0x4b47ba, _0x544a02 = _0x5c5e88[_0x4a1660(0x101)];
    _0x5c5e88[_0x4a1660(0x121)][_0x4a1660(0x11e)]('custom_script', {
        'label': _t('Custom Script'),
        'category': _t('Basic'),
        'select': !![],
        'render': () => {
            const _0x1d51f8 = _0x4a1660;
            return '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>' + icons[_0x1d51f8(0x108)] + _0x1d51f8(0x113) + _t('Custom Script') + _0x1d51f8(0xff);
        },
        'content': { 'type': 'custom_script' }
    });
    class _0x339bac extends QWebBlockModel {
        constructor() {
            super(...arguments);
        }
        get ['defaults']() {
            return {
                ...super['defaults'],
                'name': _t('Custom Script'),
                'classes': ['custom_script'],
                'attributes': {},
                'default_template': 'ylhc_dashboard.custom_script',
                'template_category': 'custom_script',
                'search_sensitive': !![],
                'load_config_async': ![],
                'disable_children': !![]
            };
        }
        static ['isComponent'](_0x11070b) {
            const _0x1fb5be = _0x4a1660;
            if (_0x11070b && _0x11070b[_0x1fb5be(0x120)] && _0x11070b['classList'][_0x1fb5be(0x11c)]('custom_script'))
                return { 'type': 'custom_script' };
        }
    }
    class _0x42614d extends QWebBlockView {
        constructor() {
            super(...arguments);
        }
        ['wrap_style'](_0x2f0d33) {
            const _0x81d9f7 = _0x4a1660;
            let _0x5c8f71 = this[_0x81d9f7(0x122)]['em'][_0x81d9f7(0xf9)](), _0x115e5c = _0x5c8f71['view'][_0x81d9f7(0x105)], _0x564c67 = _0x115e5c[_0x81d9f7(0x10d)]('model'), _0x2c3813 = _0x564c67[_0x81d9f7(0x10c)];
            return _0x2f0d33 = _0x2f0d33[_0x81d9f7(0xf6)](/[^\}]*\{/g, function (_0x5923ab) {
                const _0xc3328e = _0x81d9f7;
                let _0x859392 = _0x5923ab[_0xc3328e(0xf6)]('{', '')['replace']('}', '')[_0xc3328e(0x123)]();
                return _0x859392 = _0x859392[_0xc3328e(0x10a)](',')[_0xc3328e(0x109)](_0x2fdb1a => {
                    const _0x484ed0 = _0xc3328e;
                    return _0x2fdb1a = _0x2fdb1a[_0x484ed0(0xf6)](/\/\*.*\*\//g, ''), _0x2fdb1a = _0x2fdb1a['replace'](/\/\/.*/g, ''), _0x2fdb1a[_0x484ed0(0x123)]()[_0x484ed0(0x11d)]('&') ? '#' + _0x2c3813 + _0x2fdb1a[_0x484ed0(0x123)]()['replace']('&', '') : '#' + _0x2c3813 + '\x20' + _0x2fdb1a['trim']();
                })['join'](','), _0x859392 + '\x20{';
            }), _0x2f0d33;
        }
        ['_onchange_styles']() {
            const _0x5708b7 = _0x4a1660;
            let _0x11a132 = this['model']['get']('styles');
            _0x11a132 && _0x11a132[_0x5708b7(0x123)]() != '' ? setTimeout(() => {
                this['add_custom_style'](_0x11a132);
            }, 0x0) : this[_0x5708b7(0xf8)]();
        }
        [_0x4a1660(0xf8)]() {
            const _0x40f8d0 = _0x4a1660;
            var _0xa4c339 = grapesjs['$']('head');
            let _0x3ebba4 = _0x40f8d0(0x110) + this[_0x40f8d0(0x122)][_0x40f8d0(0x10c)], _0x108d8c = document[_0x40f8d0(0xfe)](_0x3ebba4);
            _0x108d8c && _0xa4c339[0x0][_0x40f8d0(0x107)](_0x108d8c);
        }
        [_0x4a1660(0x102)](_0x52430b) {
            const _0x4e5a2d = _0x4a1660;
            let _0x1387ab = _0x4e5a2d(0x110) + this[_0x4e5a2d(0x122)]['ccid'], _0x7f305b = document['getElementById'](_0x1387ab);
            _0x7f305b && _0x7f305b[_0x4e5a2d(0x114)](), !_0x7f305b && (_0x7f305b = document[_0x4e5a2d(0xf7)]('style'), _0x7f305b['id'] = _0x1387ab), _0x7f305b['styleSheet'] ? _0x7f305b[_0x4e5a2d(0x111)][_0x4e5a2d(0xfa)] = this[_0x4e5a2d(0x103)](_0x52430b) : _0x7f305b[_0x4e5a2d(0x100)] = this[_0x4e5a2d(0x103)](_0x52430b), document[_0x4e5a2d(0x112)]('head')[0x0][_0x4e5a2d(0xfb)](_0x7f305b);
        }
        [_0x4a1660(0x116)]() {
            const _0x4e3ef5 = _0x4a1660;
            return super[_0x4e3ef5(0x116)](), this['render_template']({}, !![]), this;
        }
    }
    _0x544a02[_0x4a1660(0xfc)]('custom_script', {
        'model': _0x339bac,
        'view': _0x42614d
    });
}
BlockRegistry[a0_0x4b47ba(0x11e)]('custom_script', builder);