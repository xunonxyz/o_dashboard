const a0_0x4f4c12 = a0_0x1b5e;
(function (_0x5aa7aa, _0x13d2b3) {
    const _0x54ac74 = a0_0x1b5e, _0x59694d = _0x5aa7aa();
    while (!![]) {
        try {
            const _0x48c0f2 = -parseInt(_0x54ac74(0x1e2)) / 0x1 * (-parseInt(_0x54ac74(0x1e0)) / 0x2) + parseInt(_0x54ac74(0x1de)) / 0x3 + parseInt(_0x54ac74(0x1d4)) / 0x4 + parseInt(_0x54ac74(0x1dd)) / 0x5 + -parseInt(_0x54ac74(0x1d8)) / 0x6 + -parseInt(_0x54ac74(0x1e3)) / 0x7 + -parseInt(_0x54ac74(0x1e1)) / 0x8 * (parseInt(_0x54ac74(0x1db)) / 0x9);
            if (_0x48c0f2 === _0x13d2b3)
                break;
            else
                _0x59694d['push'](_0x59694d['shift']());
        } catch (_0x32d0a7) {
            _0x59694d['push'](_0x59694d['shift']());
        }
    }
}(a0_0x529b, 0x82563));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock['QWebBlockModel'], QWebBlockView = QWebBlock['QWebBlockView'];
export function builder(_0x5efd57, _0x57c655) {
    const _0x27cb6e = a0_0x1b5e, _0x550f7e = _0x5efd57[_0x27cb6e(0x1d6)];
    _0x5efd57[_0x27cb6e(0x1df)][_0x27cb6e(0x1d9)]('progress_bar', {
        'label': _t('Progress Bar'),
        'category': _t('Statistics'),
        'select': !![],
        'render': () => {
            const _0x347000 = _0x27cb6e;
            return '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>' + icons[_0x347000(0x1d7)] + _0x347000(0x1dc) + _t('Progress Bar') + _0x347000(0x1e6);
        },
        'content': { 'type': 'progress_bar' }
    });
    class _0x1352af extends QWebBlockModel {
        get [_0x27cb6e(0x1d5)]() {
            const _0x5ca467 = _0x27cb6e;
            return {
                ...super[_0x5ca467(0x1d5)],
                'name': _t('Progress Bar'),
                'classes': ['progress_bar'],
                'attributes': {},
                'default_template': 'ylhc_dashboard.progress_bar_style_one',
                'template_category': 'statistics',
                'block_category': 'progress_bar',
                'search_sensitive': !![],
                'load_config_async': !![],
                'disable_children': ![]
            };
        }
        static ['isComponent'](_0x1b208d) {
            const _0x4aeb5a = _0x27cb6e;
            if (_0x1b208d && _0x1b208d[_0x4aeb5a(0x1da)] && _0x1b208d[_0x4aeb5a(0x1da)]['contains']('progress_bar'))
                return { 'type': 'progress_bar' };
        }
    }
    class _0x3c19b7 extends QWebBlockView {
        constructor() {
            super(), this['events'] = {};
        }
        [_0x27cb6e(0x1e4)]() {
            const _0x30f1bb = _0x27cb6e;
            super[_0x30f1bb(0x1e4)]();
        }
    }
    _0x550f7e[_0x27cb6e(0x1e5)]('progress_bar', {
        'model': _0x1352af,
        'view': _0x3c19b7
    });
}
BlockRegistry[a0_0x4f4c12(0x1d9)]('progress_bar', builder);
function a0_0x1b5e(_0x3badff, _0x39664d) {
    const _0x529bba = a0_0x529b();
    return a0_0x1b5e = function (_0x1b5efb, _0x4a2771) {
        _0x1b5efb = _0x1b5efb - 0x1d4;
        let _0x41f5ee = _0x529bba[_0x1b5efb];
        return _0x41f5ee;
    }, a0_0x1b5e(_0x3badff, _0x39664d);
}
function a0_0x529b() {
    const _0x1e3195 = [
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        '4983895XvFDIF',
        '3105522ScOKeX',
        'BlockManager',
        '4iVTILm',
        '1482904WrIUaP',
        '373494LyeWTp',
        '282870KYaaUP',
        'init',
        'addType',
        '</div></div>',
        '3314932lbFxOL',
        'defaults',
        'DomComponents',
        'progress_bar',
        '3742116uXTcZW',
        'add',
        'classList',
        '117AHXZMK'
    ];
    a0_0x529b = function () {
        return _0x1e3195;
    };
    return a0_0x529b();
}