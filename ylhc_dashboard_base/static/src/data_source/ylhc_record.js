function a0_0x47fb() {
    const _0x1fae5b = [
        'get_value',
        '18141bkgYKN',
        'get_values',
        '2267500aINBpB',
        '150380tNyHkx',
        'push',
        'get_field',
        'col_names',
        'get_fields',
        'field_type',
        '_fields_cache',
        'fields',
        '102ZrTWxB',
        '132618OSqyHG',
        '4127277wFDjxQ',
        '50fRFGLb',
        '4984rqkJBq',
        'format_value',
        '33wLkffi',
        'has_field',
        '7614FrEySi',
        'get_col_names',
        'record_data',
        '1456212xxfvmR'
    ];
    a0_0x47fb = function () {
        return _0x1fae5b;
    };
    return a0_0x47fb();
}
function a0_0x29e6(_0xd19a0, _0x79abd6) {
    const _0x47fb4a = a0_0x47fb();
    return a0_0x29e6 = function (_0x29e649, _0x2af2f8) {
        _0x29e649 = _0x29e649 - 0x7b;
        let _0x1ff992 = _0x47fb4a[_0x29e649];
        return _0x1ff992;
    }, a0_0x29e6(_0xd19a0, _0x79abd6);
}
const a0_0x5aeae0 = a0_0x29e6;
(function (_0x30e385, _0x2e53e8) {
    const _0x45c6c4 = a0_0x29e6, _0x520c0c = _0x30e385();
    while (!![]) {
        try {
            const _0xf9a795 = parseInt(_0x45c6c4(0x88)) / 0x1 + -parseInt(_0x45c6c4(0x87)) / 0x2 * (-parseInt(_0x45c6c4(0x7c)) / 0x3) + -parseInt(_0x45c6c4(0x7f)) / 0x4 * (-parseInt(_0x45c6c4(0x8a)) / 0x5) + parseInt(_0x45c6c4(0x92)) / 0x6 + parseInt(_0x45c6c4(0x89)) / 0x7 + parseInt(_0x45c6c4(0x8b)) / 0x8 * (-parseInt(_0x45c6c4(0x8f)) / 0x9) + -parseInt(_0x45c6c4(0x7e)) / 0xa * (parseInt(_0x45c6c4(0x8d)) / 0xb);
            if (_0xf9a795 === _0x2e53e8)
                break;
            else
                _0x520c0c['push'](_0x520c0c['shift']());
        } catch (_0x3ed69c) {
            _0x520c0c['push'](_0x520c0c['shift']());
        }
    }
}(a0_0x47fb, 0x6be72));
export class Record {
    constructor(_0x1c59c3, _0x2daa7c = null) {
        const _0x3dc802 = a0_0x29e6;
        return this[_0x3dc802(0x91)] = _0x1c59c3, this[_0x3dc802(0x85)] = _0x2daa7c, new Proxy(this, {
            'get'(_0x20bbfb, _0x3e3f1d) {
                if (_0x3e3f1d in _0x20bbfb)
                    return _0x20bbfb[_0x3e3f1d];
                return _0x20bbfb['record_data'][_0x3e3f1d];
            },
            'set'(_0x2b58fa, _0x4e64c8, _0x3e8ac2) {
                const _0x483ca7 = _0x3dc802;
                return _0x4e64c8 in _0x2b58fa ? _0x2b58fa[_0x4e64c8] = _0x3e8ac2 : _0x2b58fa[_0x483ca7(0x91)][_0x4e64c8] = _0x3e8ac2, !![];
            }
        });
    }
    [a0_0x5aeae0(0x7b)](_0x47d750) {
        return this['record_data'][_0x47d750];
    }
    get [a0_0x5aeae0(0x82)]() {
        const _0xfafaaa = a0_0x5aeae0;
        let _0x5ee8ac = [];
        for (let _0x3c9f34 in this[_0xfafaaa(0x91)]) {
            _0x5ee8ac[_0xfafaaa(0x80)](_0x3c9f34);
        }
        return _0x5ee8ac;
    }
    [a0_0x5aeae0(0x90)]() {
        const _0x33e854 = a0_0x5aeae0;
        return this[_0x33e854(0x82)];
    }
    get ['values']() {
        const _0x5e9f15 = a0_0x5aeae0;
        let _0x357aa9 = [];
        for (let _0x532bf7 in this['record_data']) {
            _0x357aa9[_0x5e9f15(0x80)](this['record_data'][_0x532bf7]);
        }
        return _0x357aa9;
    }
    [a0_0x5aeae0(0x7d)]() {
        return this['values'];
    }
    get ['fields']() {
        const _0x29496e = a0_0x5aeae0;
        if (this[_0x29496e(0x85)])
            return Object['values'](this['_fields_cache']);
        return [];
    }
    [a0_0x5aeae0(0x81)](_0x4c4850) {
        const _0x49e1f1 = a0_0x5aeae0;
        if (this[_0x49e1f1(0x85)])
            return this[_0x49e1f1(0x85)][_0x4c4850];
        return null;
    }
    [a0_0x5aeae0(0x83)]() {
        const _0x2d38c6 = a0_0x5aeae0;
        return this[_0x2d38c6(0x86)];
    }
    [a0_0x5aeae0(0x8e)](_0x51f6e2) {
        const _0x52cd8b = a0_0x5aeae0;
        if (this[_0x52cd8b(0x85)])
            return _0x51f6e2 in this['_fields_cache'];
        return _0x51f6e2 in this['record_data'];
    }
    ['get_field_type'](_0x355ab6) {
        const _0x18ed39 = a0_0x5aeae0, _0x4702de = this[_0x18ed39(0x81)](_0x355ab6);
        return _0x4702de ? _0x4702de[_0x18ed39(0x84)] : null;
    }
    [a0_0x5aeae0(0x8c)](_0x46e16c) {
        const _0x4a4976 = a0_0x5aeae0, _0x1793c5 = this[_0x4a4976(0x81)](_0x46e16c), _0x3f9ac6 = this['get_value'](_0x46e16c);
        return _0x1793c5 ? _0x1793c5[_0x4a4976(0x8c)](_0x3f9ac6) : _0x3f9ac6;
    }
}