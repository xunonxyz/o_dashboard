const a0_0xec2b3b = a0_0x2681;
(function (_0x951f87, _0x161ad8) {
    const _0x42822f = a0_0x2681, _0x2ea07c = _0x951f87();
    while (!![]) {
        try {
            const _0x323bb2 = -parseInt(_0x42822f(0x1bd)) / 0x1 + parseInt(_0x42822f(0x1b3)) / 0x2 + parseInt(_0x42822f(0x1b6)) / 0x3 * (-parseInt(_0x42822f(0x1b9)) / 0x4) + -parseInt(_0x42822f(0x1bf)) / 0x5 * (parseInt(_0x42822f(0x1b7)) / 0x6) + parseInt(_0x42822f(0x1b8)) / 0x7 + -parseInt(_0x42822f(0x1be)) / 0x8 + parseInt(_0x42822f(0x1b4)) / 0x9;
            if (_0x323bb2 === _0x161ad8)
                break;
            else
                _0x2ea07c['push'](_0x2ea07c['shift']());
        } catch (_0x57c762) {
            _0x2ea07c['push'](_0x2ea07c['shift']());
        }
    }
}(a0_0x5d42, 0xcce59));
import { patch } from '@web/core/utils/patch';
import { X2ManyFieldDialog } from '@web/views/fields/relational_utils';
function a0_0x2681(_0x368ee3, _0x5771d0) {
    const _0x5d42ea = a0_0x5d42();
    return a0_0x2681 = function (_0x2681cd, _0x5be10a) {
        _0x2681cd = _0x2681cd - 0x1b2;
        let _0x12f462 = _0x5d42ea[_0x2681cd];
        return _0x12f462;
    }, a0_0x2681(_0x368ee3, _0x5771d0);
}
function a0_0x5d42() {
    const _0x2332e3 = [
        '2961280WbJvno',
        '95769SyglXq',
        'special',
        '33Zmkaiz',
        '168042tNskCG',
        '3984470dXskYY',
        '14464RRMppI',
        'prototype',
        'name',
        'env',
        '228741jCmUOG',
        '4484952TUkGAC',
        '70IXAhZk',
        'record',
        'trigger'
    ];
    a0_0x5d42 = function () {
        return _0x2332e3;
    };
    return a0_0x5d42();
}
patch(X2ManyFieldDialog[a0_0xec2b3b(0x1ba)], {
    async 'beforeExecuteActionButton'(_0x14a39e) {
        const _0x4561f3 = a0_0xec2b3b;
        if (_0x14a39e[_0x4561f3(0x1b5)] == 'just_notify') {
            let _0x40142f = _0x14a39e[_0x4561f3(0x1bb)];
            return _0x40142f && this[_0x4561f3(0x1bc)]['bus'][_0x4561f3(0x1b2)](_0x40142f, this[_0x4561f3(0x1c0)]), ![];
        }
        await super['beforeExecuteActionButton'](...arguments);
        if (_0x14a39e['special'] == 'save_and_notify') {
            let _0x2fce09 = _0x14a39e[_0x4561f3(0x1bb)];
            if (_0x2fce09)
                return this[_0x4561f3(0x1bc)]['bus'][_0x4561f3(0x1b2)](_0x2fce09, this[_0x4561f3(0x1c0)]), ![];
        }
    }
});