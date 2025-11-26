const a0_0x2619f3 = a0_0x1aa6;
(function (_0x57da1f, _0x17d6b1) {
    const _0x701ffd = a0_0x1aa6, _0xa69f6c = _0x57da1f();
    while (!![]) {
        try {
            const _0x5250fa = -parseInt(_0x701ffd(0x154)) / 0x1 * (parseInt(_0x701ffd(0x161)) / 0x2) + -parseInt(_0x701ffd(0x15f)) / 0x3 + -parseInt(_0x701ffd(0x151)) / 0x4 + parseInt(_0x701ffd(0x15a)) / 0x5 * (-parseInt(_0x701ffd(0x160)) / 0x6) + parseInt(_0x701ffd(0x159)) / 0x7 + parseInt(_0x701ffd(0x152)) / 0x8 + parseInt(_0x701ffd(0x155)) / 0x9;
            if (_0x5250fa === _0x17d6b1)
                break;
            else
                _0xa69f6c['push'](_0xa69f6c['shift']());
        } catch (_0x40aaa2) {
            _0xa69f6c['push'](_0xa69f6c['shift']());
        }
    }
}(a0_0x4ce2, 0x1b0e0));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock[a0_0x2619f3(0x162)], QWebBlockView = QWebBlock[a0_0x2619f3(0x15e)];
function a0_0x1aa6(_0x6f839b, _0x6538ba) {
    const _0x4ce2d0 = a0_0x4ce2();
    return a0_0x1aa6 = function (_0x1aa6c1, _0x52df4b) {
        _0x1aa6c1 = _0x1aa6c1 - 0x14b;
        let _0x237419 = _0x4ce2d0[_0x1aa6c1];
        return _0x237419;
    }, a0_0x1aa6(_0x6f839b, _0x6538ba);
}
export function builder(_0x500b0c, _0x203c69) {
    const _0xfcef28 = a0_0x2619f3, _0x4f9ff5 = _0x500b0c['DomComponents'];
    _0x500b0c[_0xfcef28(0x150)][_0xfcef28(0x15d)]('field_statistics', {
        'label': _t('Field Statistics'),
        'category': _t('Statistics'),
        'select': !![],
        'render': () => {
            const _0x5b80e9 = _0xfcef28;
            return _0x5b80e9(0x14d) + icons[_0x5b80e9(0x156)] + _0x5b80e9(0x14e) + _t('Field Statistics') + _0x5b80e9(0x14b);
        },
        'content': { 'type': 'field_statistics' }
    });
    class _0x1ad009 extends QWebBlockModel {
        get [_0xfcef28(0x153)]() {
            return {
                ...super['defaults'],
                'name': _t('Statistics'),
                'classes': ['field_statistics'],
                'has_config': !![],
                'default_template': 'ylhc_dashboard.field_statistics_style_1',
                'template_category': 'field_statistics'
            };
        }
        static [_0xfcef28(0x15b)](_0x2cfb5d) {
            const _0x22a8ce = _0xfcef28;
            if (_0x2cfb5d && _0x2cfb5d[_0x22a8ce(0x14c)] && _0x2cfb5d[_0x22a8ce(0x14c)][_0x22a8ce(0x158)]('field_statistics'))
                return { 'type': 'field_statistics' };
        }
    }
    class _0x2950ce extends QWebBlockView {
        [_0xfcef28(0x14f)]() {
            const _0x5638bd = _0xfcef28;
            super[_0x5638bd(0x14f)]();
        }
        ['render'](..._0x48eaf5) {
            const _0x1a4af5 = _0xfcef28;
            return super[_0x1a4af5(0x15c)](..._0x48eaf5), this;
        }
    }
    _0x4f9ff5[_0xfcef28(0x157)]('field_statistics', {
        'model': _0x1ad009,
        'view': _0x2950ce
    });
}
BlockRegistry[a0_0x2619f3(0x15d)]('field_statistics', builder);
function a0_0x4ce2() {
    const _0x12839f = [
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        'init',
        'BlockManager',
        '239724KyUwYH',
        '1323760YlUKrr',
        'defaults',
        '190kSGKDs',
        '1128798ZrXaZy',
        'statistics_svg',
        'addType',
        'contains',
        '1387603YQQFWA',
        '5mxjNNd',
        'isComponent',
        'render',
        'add',
        'QWebBlockView',
        '436713wKmaMR',
        '707358QuHKCf',
        '578jnhMGw',
        'QWebBlockModel',
        '</div></div>',
        'classList'
    ];
    a0_0x4ce2 = function () {
        return _0x12839f;
    };
    return a0_0x4ce2();
}