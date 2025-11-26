const a0_0x49df5d = a0_0x1590;
(function (_0x5a29ba, _0x3e1b26) {
    const _0x21c776 = a0_0x1590, _0x2fbf67 = _0x5a29ba();
    while (!![]) {
        try {
            const _0x3f6c93 = -parseInt(_0x21c776(0xe0)) / 0x1 + parseInt(_0x21c776(0xe3)) / 0x2 * (parseInt(_0x21c776(0xe1)) / 0x3) + -parseInt(_0x21c776(0xd9)) / 0x4 * (-parseInt(_0x21c776(0xd5)) / 0x5) + -parseInt(_0x21c776(0xdd)) / 0x6 * (parseInt(_0x21c776(0xdf)) / 0x7) + parseInt(_0x21c776(0xe5)) / 0x8 + -parseInt(_0x21c776(0xde)) / 0x9 + parseInt(_0x21c776(0xd7)) / 0xa;
            if (_0x3f6c93 === _0x3e1b26)
                break;
            else
                _0x2fbf67['push'](_0x2fbf67['shift']());
        } catch (_0xb2722b) {
            _0x2fbf67['push'](_0x2fbf67['shift']());
        }
    }
}(a0_0x2bec, 0x8db1b));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x2bec() {
    const _0xe056dd = [
        '464222TLlrWp',
        '1853301uPKWOe',
        'DomComponents',
        '2BhGLdR',
        'forEach',
        '107024AjzqrL',
        'set',
        'prototype',
        'get',
        'getType',
        'add',
        'push',
        '5MAAqDl',
        'model',
        '17850410BqGJeg',
        'addType',
        '1330312sIKxYv',
        'initToolbar',
        'command',
        'apply',
        '12mSLaCS',
        '8002197ydvagv',
        '2852605BBfkPd'
    ];
    a0_0x2bec = function () {
        return _0xe056dd;
    };
    return a0_0x2bec();
}
import { _t } from '@web/core/l10n/translation';
function a0_0x1590(_0x4a4a1c, _0x3132f4) {
    const _0x2becc9 = a0_0x2bec();
    return a0_0x1590 = function (_0x15901d, _0x564af8) {
        _0x15901d = _0x15901d - 0xd1;
        let _0x348109 = _0x2becc9[_0x15901d];
        return _0x348109;
    }, a0_0x1590(_0x4a4a1c, _0x3132f4);
}
export function builder(_0x408eba, _0x2973d2) {
    const _0x4c1562 = a0_0x1590, _0x4bd785 = _0x408eba[_0x4c1562(0xe2)], _0x51d02f = _0x408eba['Commands'], _0x1ef219 = 'convert-component';
    [
        'script',
        'qweb'
    ][_0x4c1562(0xe4)](_0x4b13ea => {
        const _0x3b28bd = _0x4c1562, _0x37c2a9 = _0x4bd785[_0x3b28bd(0xd2)](_0x4b13ea)?.[_0x3b28bd(0xd6)];
        _0x4bd785[_0x3b28bd(0xd8)](_0x4b13ea, {
            'model': {
                'initToolbar'() {
                    const _0x22ee7a = _0x3b28bd;
                    _0x37c2a9[_0x22ee7a(0xe7)][_0x22ee7a(0xda)][_0x22ee7a(0xdc)](this, arguments);
                    const _0x58fe9a = this[_0x22ee7a(0xd1)]('toolbar'), _0x2ba169 = _0x58fe9a?.['some'](_0x100a56 => _0x100a56[_0x22ee7a(0xdb)] === _0x1ef219);
                    !_0x2ba169 && (_0x58fe9a?.[_0x22ee7a(0xd4)]({
                        'command': _0x1ef219,
                        'label': '<i class="fa fa-exchange"></i>'
                    }), this[_0x22ee7a(0xe6)]('toolbar', _0x58fe9a));
                }
            }
        });
    });
}
BlockRegistry[a0_0x49df5d(0xd3)]('component_converter', builder);