function a0_0x488f() {
    const _0x9601a = [
        '664rcoTkP',
        '393064MblVVU',
        'resolve',
        '6hhIDOi',
        '60741YTCOWC',
        '1598100OgHAFu',
        '60291SHoFNQ',
        'body',
        'replace',
        '513819ytFJBg',
        'match',
        '389362pFufDl',
        'split',
        '872945FBqlkf',
        'length',
        'contains'
    ];
    a0_0x488f = function () {
        return _0x9601a;
    };
    return a0_0x488f();
}
function a0_0x4502(_0x2976d3, _0x4dd04a) {
    const _0x488ffb = a0_0x488f();
    return a0_0x4502 = function (_0x45021d, _0x2ccf48) {
        _0x45021d = _0x45021d - 0x1e2;
        let _0x4d651c = _0x488ffb[_0x45021d];
        return _0x4d651c;
    }, a0_0x4502(_0x2976d3, _0x4dd04a);
}
const a0_0xccd762 = a0_0x4502;
(function (_0x48b813, _0x2fb94c) {
    const _0x2a1e06 = a0_0x4502, _0x131a83 = _0x48b813();
    while (!![]) {
        try {
            const _0xc84b = -parseInt(_0x2a1e06(0x1eb)) / 0x1 + -parseInt(_0x2a1e06(0x1e2)) / 0x2 + parseInt(_0x2a1e06(0x1f0)) / 0x3 + parseInt(_0x2a1e06(0x1e8)) / 0x4 + -parseInt(_0x2a1e06(0x1e4)) / 0x5 + parseInt(_0x2a1e06(0x1ea)) / 0x6 * (-parseInt(_0x2a1e06(0x1ec)) / 0x7) + parseInt(_0x2a1e06(0x1e7)) / 0x8 * (parseInt(_0x2a1e06(0x1ed)) / 0x9);
            if (_0xc84b === _0x2fb94c)
                break;
            else
                _0x131a83['push'](_0x131a83['shift']());
        } catch (_0x4f7342) {
            _0x131a83['push'](_0x131a83['shift']());
        }
    }
}(a0_0x488f, 0x28d4d));
export function normalize_script(_0x285247) {
    const _0x5c1c79 = a0_0x4502;
    if (!_0x285247)
        return _0x285247;
    let _0x26e636 = ![];
    _0x285247 = _0x285247[_0x5c1c79(0x1ef)](/\boptions\b/g, 'option');
    let _0x97c4bb = _0x285247[_0x5c1c79(0x1e3)]('\n'), _0xecc1b1 = 0x0, _0x43fbfe = ![];
    for (let _0x29af60 of _0x97c4bb) {
        let _0x107eb2 = (_0x29af60[_0x5c1c79(0x1f1)](/\{/g) || [])[_0x5c1c79(0x1e5)], _0x4367e2 = (_0x29af60[_0x5c1c79(0x1f1)](/\}/g) || [])[_0x5c1c79(0x1e5)];
        (_0x29af60[_0x5c1c79(0x1f1)](/function\s+\w+\s*\(/) || _0x29af60[_0x5c1c79(0x1f1)](/\w+\s*:\s*function\s*\(/) || _0x29af60['match'](/=>\s*\{/)) && (_0x43fbfe = !![]);
        if (_0xecc1b1 === 0x0 && !_0x43fbfe) {
            if (_0x29af60[_0x5c1c79(0x1f1)](/^\s*(const|let|var)\s+option\s*=/)) {
                _0x26e636 = !![];
                break;
            }
        }
        _0xecc1b1 += _0x107eb2 - _0x4367e2, _0xecc1b1 === 0x0 && (_0x43fbfe = ![]);
    }
    return !_0x26e636 && (_0x285247 = 'let option = {};\n' + _0x285247), !_0x285247[_0x5c1c79(0x1f1)](/setOption/) && !_0x285247[_0x5c1c79(0x1f1)](/set_option/) && (_0x285247 = _0x285247 + '\nthis.setOption(option);'), _0x285247;
}
export function waitForElement(_0x41215e, _0x20505e = 0x64) {
    return new Promise((_0x9fc45f, _0x4b5686) => {
        const _0x30ac92 = () => {
            const _0x437b6d = a0_0x4502;
            if (document[_0x437b6d(0x1ee)][_0x437b6d(0x1e6)](_0x41215e)) {
                _0x9fc45f(_0x41215e);
                return;
            }
            setTimeout(_0x30ac92, _0x20505e);
        };
        _0x30ac92();
    });
}
export function batched(_0x2a0c45, _0x5f2298 = () => Promise[a0_0xccd762(0x1e9)]()) {
    let _0x27888e = ![];
    return async (..._0x5d813c) => {
        !_0x27888e && (_0x27888e = !![], await _0x5f2298(), _0x27888e = ![], _0x2a0c45(..._0x5d813c));
    };
}