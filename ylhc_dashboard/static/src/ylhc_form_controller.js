(function (_0x5ae1a9, _0x2a473e) {
    const _0x530035 = a0_0x2197, _0x25dbb8 = _0x5ae1a9();
    while (!![]) {
        try {
            const _0x4f4505 = -parseInt(_0x530035(0x1d8)) / 0x1 + parseInt(_0x530035(0x1e1)) / 0x2 * (-parseInt(_0x530035(0x1df)) / 0x3) + parseInt(_0x530035(0x1e2)) / 0x4 * (-parseInt(_0x530035(0x1d9)) / 0x5) + -parseInt(_0x530035(0x1d6)) / 0x6 * (parseInt(_0x530035(0x1e0)) / 0x7) + parseInt(_0x530035(0x1d3)) / 0x8 * (-parseInt(_0x530035(0x1e3)) / 0x9) + -parseInt(_0x530035(0x1db)) / 0xa + -parseInt(_0x530035(0x1dc)) / 0xb * (-parseInt(_0x530035(0x1d4)) / 0xc);
            if (_0x4f4505 === _0x2a473e)
                break;
            else
                _0x25dbb8['push'](_0x25dbb8['shift']());
        } catch (_0x46e7ef) {
            _0x25dbb8['push'](_0x25dbb8['shift']());
        }
    }
}(a0_0x2869, 0x9f46c));
import { patch } from '@web/core/utils/patch';
function a0_0x2869() {
    const _0x5924a7 = [
        'special',
        '392LvWBKI',
        '49083768XkVusq',
        'env',
        '121092ufgMie',
        'root',
        '161366xCjOZp',
        '230040sHVlvC',
        'name',
        '5153880ubrSza',
        '11KjyegE',
        'bus',
        'trigger',
        '2787mRIRYL',
        '77uKYNma',
        '1802iDeYbA',
        '104nwZrzU',
        '92925ZKdVRm',
        'beforeExecuteActionButton'
    ];
    a0_0x2869 = function () {
        return _0x5924a7;
    };
    return a0_0x2869();
}
function a0_0x2197(_0x4d18f7, _0xa60889) {
    const _0x28693f = a0_0x2869();
    return a0_0x2197 = function (_0x21973b, _0x3f46d0) {
        _0x21973b = _0x21973b - 0x1d2;
        let _0x409311 = _0x28693f[_0x21973b];
        return _0x409311;
    }, a0_0x2197(_0x4d18f7, _0xa60889);
}
import { FormController } from '@web/views/form/form_controller';
patch(FormController['prototype'], {
    async 'beforeExecuteActionButton'(_0x59e0c0) {
        const _0x34fb58 = a0_0x2197;
        if (_0x59e0c0['special'] == 'just_notify') {
            let _0x4be8b7 = _0x59e0c0[_0x34fb58(0x1da)];
            return _0x4be8b7 && this['env'][_0x34fb58(0x1dd)][_0x34fb58(0x1de)](_0x4be8b7, this['model'][_0x34fb58(0x1d7)]), ![];
        }
        await super[_0x34fb58(0x1e4)](...arguments);
        if (_0x59e0c0[_0x34fb58(0x1d2)] == 'save_and_notify') {
            let _0x4ea629 = _0x59e0c0[_0x34fb58(0x1da)];
            if (_0x4ea629)
                return this[_0x34fb58(0x1d5)]['bus'][_0x34fb58(0x1de)](_0x4ea629, this['model'][_0x34fb58(0x1d7)]), ![];
        }
    }
});