function a0_0x5470(_0x3c8b94, _0x1a0e50) {
    const _0x342d4b = a0_0x342d();
    return a0_0x5470 = function (_0x5470de, _0x20774a) {
        _0x5470de = _0x5470de - 0x1e9;
        let _0x2ef441 = _0x342d4b[_0x5470de];
        return _0x2ef441;
    }, a0_0x5470(_0x3c8b94, _0x1a0e50);
}
const a0_0x43342e = a0_0x5470;
(function (_0x27652b, _0x184876) {
    const _0x121511 = a0_0x5470, _0x93bca2 = _0x27652b();
    while (!![]) {
        try {
            const _0x36b000 = parseInt(_0x121511(0x1e9)) / 0x1 + parseInt(_0x121511(0x1f3)) / 0x2 * (-parseInt(_0x121511(0x1fe)) / 0x3) + -parseInt(_0x121511(0x1ff)) / 0x4 * (parseInt(_0x121511(0x1ed)) / 0x5) + -parseInt(_0x121511(0x1eb)) / 0x6 + -parseInt(_0x121511(0x1f8)) / 0x7 + -parseInt(_0x121511(0x1fc)) / 0x8 * (-parseInt(_0x121511(0x1f4)) / 0x9) + parseInt(_0x121511(0x201)) / 0xa;
            if (_0x36b000 === _0x184876)
                break;
            else
                _0x93bca2['push'](_0x93bca2['shift']());
        } catch (_0x34786c) {
            _0x93bca2['push'](_0x93bca2['shift']());
        }
    }
}(a0_0x342d, 0xda808));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x342d() {
    const _0x5d1e27 = [
        'DomComponents',
        '7148140MoQHTV',
        '1697908nAIHMr',
        'qweb_template_svg',
        '649758vsRMOW',
        'addType',
        '219495nWSBZs',
        '</div></div>',
        'BlockManager',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>',
        'QWebBlockModel',
        '2yPQOxc',
        '9OVzEFA',
        'contains',
        'classList',
        'add',
        '2170791qnjkZj',
        'QWebBlockView',
        'events',
        'prototype',
        '13914696rZQvEl',
        'defaults',
        '3643218aotwHg',
        '148gPymwe'
    ];
    a0_0x342d = function () {
        return _0x5d1e27;
    };
    return a0_0x342d();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock[a0_0x43342e(0x1f2)], QWebBlockView = QWebBlock[a0_0x43342e(0x1f9)];
export function builder(_0x2a4da8, _0x1ba94e) {
    const _0x4c274f = a0_0x43342e, _0x340628 = _0x2a4da8[_0x4c274f(0x200)];
    _0x2a4da8[_0x4c274f(0x1ef)]['add']('qweb_template', {
        'label': _t('Qweb Templates'),
        'category': _t('Qweb Templates'),
        'select': !![],
        'render': () => {
            const _0x3d57db = _0x4c274f;
            return _0x3d57db(0x1f1) + icons[_0x3d57db(0x1ea)] + _0x3d57db(0x1f0) + _t('Qweb Template') + _0x3d57db(0x1ee);
        },
        'content': { 'type': 'qweb_template' }
    });
    class _0x3ae582 extends QWebBlockModel {
        get [_0x4c274f(0x1fd)]() {
            const _0x405957 = _0x4c274f;
            return {
                ...super[_0x405957(0x1fd)],
                'name': _t('Qweb Template'),
                'classes': ['qweb_template'],
                'attributes': {},
                'traits': [],
                'default_template': 'ylhc_dashboard.qweb_template_block',
                'template_category': 'qweb_template',
                'search_sensitive': !![],
                'load_config_async': ![],
                'disable_children': !![]
            };
        }
        static ['isComponent'](_0x8a1945) {
            const _0x22e3e2 = _0x4c274f;
            if (_0x8a1945 && _0x8a1945[_0x22e3e2(0x1f6)] && _0x8a1945[_0x22e3e2(0x1f6)][_0x22e3e2(0x1f5)]('qweb_template'))
                return { 'type': 'qweb_template' };
        }
    }
    class _0x388b64 extends QWebBlockView {
        constructor() {
            super(...arguments);
        }
        [_0x4c274f(0x1fa)]() {
            const _0x423abc = _0x4c274f;
            return { ...QWebBlockView[_0x423abc(0x1fb)][_0x423abc(0x1fa)] };
        }
    }
    _0x340628[_0x4c274f(0x1ec)]('qweb_template', {
        'model': _0x3ae582,
        'view': _0x388b64
    });
}
BlockRegistry[a0_0x43342e(0x1f7)]('qweb_template', builder);