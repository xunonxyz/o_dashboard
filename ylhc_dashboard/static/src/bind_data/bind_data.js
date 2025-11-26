const a0_0xb19ead = a0_0x5307;
(function (_0x3b8d1d, _0x17cef5) {
    const _0x3a73c6 = a0_0x5307, _0x1a6df0 = _0x3b8d1d();
    while (!![]) {
        try {
            const _0x4b4708 = parseInt(_0x3a73c6(0x7a)) / 0x1 + parseInt(_0x3a73c6(0x7d)) / 0x2 + -parseInt(_0x3a73c6(0x75)) / 0x3 * (parseInt(_0x3a73c6(0x81)) / 0x4) + -parseInt(_0x3a73c6(0x73)) / 0x5 * (-parseInt(_0x3a73c6(0x82)) / 0x6) + parseInt(_0x3a73c6(0x83)) / 0x7 * (parseInt(_0x3a73c6(0x85)) / 0x8) + -parseInt(_0x3a73c6(0x7b)) / 0x9 + -parseInt(_0x3a73c6(0x86)) / 0xa;
            if (_0x4b4708 === _0x17cef5)
                break;
            else
                _0x1a6df0['push'](_0x1a6df0['shift']());
        } catch (_0x3e3303) {
            _0x1a6df0['push'](_0x1a6df0['shift']());
        }
    }
}(a0_0x2d84, 0xd8ee9));
function a0_0x2d84() {
    const _0x585c4d = [
        'set',
        '1850852uWmGZu',
        '6lYRTDa',
        '951258EZGOZt',
        'get',
        '96ujowQY',
        '19296100okMMiD',
        'model',
        'forEach',
        '1542635gnELdT',
        'command',
        '3LHegIY',
        'unshift',
        'add',
        'addType',
        'getType',
        '1435852FxJgCw',
        '13229406IENoUr',
        'prototype',
        '2751406IpstdG',
        'some',
        'apply'
    ];
    a0_0x2d84 = function () {
        return _0x585c4d;
    };
    return a0_0x2d84();
}
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { _t } from '@web/core/l10n/translation';
export function builder(_0x2c5320, _0x4a03b7) {
    const _0x4fdddb = a0_0x5307, _0x13557b = _0x2c5320['DomComponents'], _0x27d405 = 'bind-data';
    [
        'default',
        'text',
        'textnode',
        'header',
        'paragraph'
    ][_0x4fdddb(0x88)](_0x1d61c2 => {
        const _0x3ce37f = _0x4fdddb, _0x20f0d4 = _0x13557b[_0x3ce37f(0x79)](_0x1d61c2)?.[_0x3ce37f(0x87)];
        _0x13557b[_0x3ce37f(0x78)](_0x1d61c2, {
            'model': {
                'initToolbar'() {
                    const _0x515a06 = _0x3ce37f;
                    _0x20f0d4[_0x515a06(0x7c)]['initToolbar'][_0x515a06(0x7f)](this, arguments);
                    const _0x5c8bcf = this[_0x515a06(0x84)]('toolbar'), _0x17a484 = _0x5c8bcf?.[_0x515a06(0x7e)](_0x21a166 => _0x21a166[_0x515a06(0x74)] === _0x27d405);
                    !_0x17a484 && (_0x5c8bcf?.[_0x515a06(0x76)]({
                        'command': _0x27d405,
                        'label': '<i class="fa fa-file-code-o"></i>'
                    }), this[_0x515a06(0x80)]('toolbar', _0x5c8bcf));
                }
            }
        });
    });
}
function a0_0x5307(_0x214375, _0x291a55) {
    const _0x2d84ba = a0_0x2d84();
    return a0_0x5307 = function (_0x530754, _0x20f583) {
        _0x530754 = _0x530754 - 0x73;
        let _0x31b533 = _0x2d84ba[_0x530754];
        return _0x31b533;
    }, a0_0x5307(_0x214375, _0x291a55);
}
BlockRegistry[a0_0xb19ead(0x77)]('bind', builder);