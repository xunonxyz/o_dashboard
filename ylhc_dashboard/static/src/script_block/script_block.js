const a0_0x22770c = a0_0x3c8f;
(function (_0x3a6883, _0x47e93e) {
    const _0x4b5af5 = a0_0x3c8f, _0x150a52 = _0x3a6883();
    while (!![]) {
        try {
            const _0x596194 = parseInt(_0x4b5af5(0x18b)) / 0x1 + parseInt(_0x4b5af5(0x17d)) / 0x2 * (-parseInt(_0x4b5af5(0x180)) / 0x3) + -parseInt(_0x4b5af5(0x17e)) / 0x4 * (parseInt(_0x4b5af5(0x17b)) / 0x5) + parseInt(_0x4b5af5(0x18e)) / 0x6 + parseInt(_0x4b5af5(0x18c)) / 0x7 * (parseInt(_0x4b5af5(0x182)) / 0x8) + -parseInt(_0x4b5af5(0x17f)) / 0x9 + -parseInt(_0x4b5af5(0x18d)) / 0xa * (-parseInt(_0x4b5af5(0x17a)) / 0xb);
            if (_0x596194 === _0x47e93e)
                break;
            else
                _0x150a52['push'](_0x150a52['shift']());
        } catch (_0x498ef3) {
            _0x150a52['push'](_0x150a52['shift']());
        }
    }
}(a0_0x43ae, 0xc7e29));
function a0_0x3c8f(_0x174e99, _0x146906) {
    const _0x43ae94 = a0_0x43ae();
    return a0_0x3c8f = function (_0x3c8f61, _0x243be1) {
        _0x3c8f61 = _0x3c8f61 - 0x17a;
        let _0x4a83fa = _0x43ae94[_0x3c8f61];
        return _0x4a83fa;
    }, a0_0x3c8f(_0x174e99, _0x146906);
}
import { BlockBase } from '@ylhc_dashboard_base/ylhc_block_base';
import { _t } from '@web/core/l10n/translation';
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
const QWebBlockModel = QWebBlock[a0_0x22770c(0x181)], QWebBlockView = QWebBlock[a0_0x22770c(0x17c)];
export function builder(_0x3d6d8c, _0x306b25) {
    const _0x5f42de = a0_0x22770c, _0x178133 = _0x3d6d8c[_0x5f42de(0x184)];
    class _0x4353b5 extends QWebBlockModel {
        static [_0x5f42de(0x186)](_0x4b1328) {
            const _0xdd4a22 = _0x5f42de;
            if (_0x4b1328 && _0x4b1328[_0xdd4a22(0x18a)] && _0x4b1328[_0xdd4a22(0x18a)]['contains']('script_block'))
                return { 'type': 'script_block' };
        }
        get [_0x5f42de(0x187)]() {
            const _0x15a78a = _0x5f42de;
            return {
                ...super[_0x15a78a(0x187)],
                'name': _t('Script Block'),
                'classes': [
                    ...super[_0x15a78a(0x187)][_0x15a78a(0x185)],
                    'script_block'
                ],
                'has_template': !![],
                'disable_children': ![],
                'load_config_async': ![],
                'config_form_res_id': 'ylhc_dashboard.config_form_bind_data'
            };
        }
        [_0x5f42de(0x190)](_0x5a2e7e, _0xdacf78 = ![]) {
            const _0x51b66f = _0x5f42de;
            if (!_0xdacf78)
                return super[_0x51b66f(0x190)](_0x5a2e7e);
            let _0x2b665a = _0x5a2e7e || this['get']('script') || '', _0x212d13 = _0x51b66f(0x188) + _0x2b665a + _0x51b66f(0x183);
            return _0x212d13;
        }
    }
    class _0x887d0e extends QWebBlockView {
    }
    _0x178133[_0x5f42de(0x189)]('script_block', {
        'model': _0x4353b5,
        'view': _0x887d0e
    });
}
function a0_0x43ae() {
    const _0x4f9184 = [
        'defaults',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20let\x20el\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20class\x20CustomScriptBlock\x20extends\x20YlhcScriptBlock\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20render()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20try\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        'addType',
        'classList',
        '1039725gbhCYs',
        '35CRlduQ',
        '10Xtdxvk',
        '3607188Qlwujl',
        'add',
        'getScriptString',
        '11179762BaTgdE',
        '10qbDoYt',
        'QWebBlockView',
        '15026AnkOLO',
        '3448ISHCyl',
        '10780056RyCWNr',
        '513FymJnI',
        'QWebBlockModel',
        '1033112BtIdHW',
        ';\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x20catch\x20(error)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20console.error(\x27Error\x20when\x20execute\x20script:\x20${error}\x27);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20return\x20new\x20CustomScriptBlock(el,\x20{}).render();\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'DomComponents',
        'classes',
        'isComponent'
    ];
    a0_0x43ae = function () {
        return _0x4f9184;
    };
    return a0_0x43ae();
}
BlockRegistry[a0_0x22770c(0x18f)]('script_block', builder);