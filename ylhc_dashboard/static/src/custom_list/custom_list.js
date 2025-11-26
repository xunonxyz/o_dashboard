function a0_0x495d() {
    const _0x5d0590 = [
        'addType',
        'DomComponents',
        'contains',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        '1594908YrACJa',
        'isComponent',
        '127347WWpGFy',
        'init',
        '</div></div>',
        '496241TrwZji',
        '16378LgAPMO',
        'add',
        '5NOCrLJ',
        '1416jJcAPC',
        '1133272VmmCrg',
        'BlockManager',
        '1802295wTLoHi',
        '5334fNiYvN',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>',
        '3QEJSnV',
        'classList',
        'defaults',
        '620bgZweC'
    ];
    a0_0x495d = function () {
        return _0x5d0590;
    };
    return a0_0x495d();
}
const a0_0x2c06e8 = a0_0x48e5;
(function (_0x2e29cf, _0x54499d) {
    const _0x4f47fa = a0_0x48e5, _0x4cc276 = _0x2e29cf();
    while (!![]) {
        try {
            const _0x4913a9 = parseInt(_0x4f47fa(0x157)) / 0x1 + -parseInt(_0x4f47fa(0x158)) / 0x2 * (-parseInt(_0x4f47fa(0x161)) / 0x3) + parseInt(_0x4f47fa(0x169)) / 0x4 * (-parseInt(_0x4f47fa(0x15a)) / 0x5) + -parseInt(_0x4f47fa(0x15b)) / 0x6 * (parseInt(_0x4f47fa(0x15f)) / 0x7) + -parseInt(_0x4f47fa(0x15c)) / 0x8 + -parseInt(_0x4f47fa(0x15e)) / 0x9 + -parseInt(_0x4f47fa(0x164)) / 0xa * (-parseInt(_0x4f47fa(0x16b)) / 0xb);
            if (_0x4913a9 === _0x54499d)
                break;
            else
                _0x4cc276['push'](_0x4cc276['shift']());
        } catch (_0x423dc8) {
            _0x4cc276['push'](_0x4cc276['shift']());
        }
    }
}(a0_0x495d, 0x49aa3));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
import { _t } from '@web/core/l10n/translation';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
const {QWebBlockModel, QWebBlockView} = QWebBlock;
function a0_0x48e5(_0x46a523, _0x1b4bc3) {
    const _0x495d29 = a0_0x495d();
    return a0_0x48e5 = function (_0x48e5ce, _0x43dacf) {
        _0x48e5ce = _0x48e5ce - 0x156;
        let _0x5ecc1b = _0x495d29[_0x48e5ce];
        return _0x5ecc1b;
    }, a0_0x48e5(_0x46a523, _0x1b4bc3);
}
export function builder(_0x27822d, _0x484a78) {
    const _0xe7673b = a0_0x48e5, _0x412e28 = _0x27822d[_0xe7673b(0x166)];
    _0x27822d[_0xe7673b(0x15d)]['add']('custom_list', {
        'label': _t('Custom List'),
        'category': _t('Tables'),
        'select': !![],
        'render': () => {
            const _0x3066fa = _0xe7673b;
            return _0x3066fa(0x160) + icons['custom_list_svg'] + _0x3066fa(0x168) + _t('Custom List') + _0x3066fa(0x156);
        },
        'content': { 'type': 'custom_list' }
    });
    class _0x3482cd extends QWebBlockModel {
        get [_0xe7673b(0x163)]() {
            const _0x5d9a9f = _0xe7673b;
            return {
                ...super[_0x5d9a9f(0x163)],
                'name': _t('Custom List'),
                'classes': ['custom_list'],
                'attributes': {},
                'default_data': [],
                'default_template': 'ylhc_dashboard.scroll_table',
                'template_category': 'list',
                'block_category': 'custom_list',
                'search_sensitive': !![],
                'load_config_async': ![],
                'disable_children': !![]
            };
        }
        static [_0xe7673b(0x16a)](_0x3bfdac) {
            const _0x66391f = _0xe7673b;
            if (_0x3bfdac && _0x3bfdac[_0x66391f(0x162)] && _0x3bfdac['classList'][_0x66391f(0x167)]('custom_list'))
                return { 'type': 'custom_list' };
        }
    }
    class _0x3f54bf extends QWebBlockView {
        [_0xe7673b(0x16c)]() {
            const _0x4db125 = _0xe7673b;
            super[_0x4db125(0x16c)]();
        }
    }
    _0x412e28[_0xe7673b(0x165)]('custom_list', {
        'model': _0x3482cd,
        'view': _0x3f54bf
    });
}
BlockRegistry[a0_0x2c06e8(0x159)]('custom_list', builder);