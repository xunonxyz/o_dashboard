const a0_0x2d76c2 = a0_0x3a17;
function a0_0x47c5() {
    const _0x3aac4e = [
        '5zeYEKb',
        'get',
        'isArray',
        'stringify',
        'update',
        'set',
        '3480036jLyPUZ',
        '_cache',
        '166ftULAC',
        'forEach',
        'length',
        'size',
        'clear',
        'remove',
        '3095356YyWkZX',
        '1278CCLWty',
        '77168PHnnJz',
        '96ywKLHE',
        'ADD',
        'has',
        '_emit',
        'CLEAR',
        'CHANGE',
        'findIndex',
        '3147186kyYzzb',
        'keys',
        '_listeners',
        'error',
        'ids',
        'callback',
        '18283oFSnDv',
        '1873512eyEYsr',
        '6410KXyBun',
        'REMOVE',
        '1043ZjffNF',
        'off',
        'sort'
    ];
    a0_0x47c5 = function () {
        return _0x3aac4e;
    };
    return a0_0x47c5();
}
(function (_0x3a6778, _0x1740d9) {
    const _0x385294 = a0_0x3a17, _0x340e65 = _0x3a6778();
    while (!![]) {
        try {
            const _0x5a2455 = -parseInt(_0x385294(0xab)) / 0x1 * (parseInt(_0x385294(0x95)) / 0x2) + -parseInt(_0x385294(0x93)) / 0x3 + parseInt(_0x385294(0xac)) / 0x4 * (parseInt(_0x385294(0x8d)) / 0x5) + -parseInt(_0x385294(0xa5)) / 0x6 + parseInt(_0x385294(0x8a)) / 0x7 * (parseInt(_0x385294(0x9d)) / 0x8) + -parseInt(_0x385294(0x9c)) / 0x9 * (parseInt(_0x385294(0xad)) / 0xa) + parseInt(_0x385294(0x9b)) / 0xb * (parseInt(_0x385294(0x9e)) / 0xc);
            if (_0x5a2455 === _0x1740d9)
                break;
            else
                _0x340e65['push'](_0x340e65['shift']());
        } catch (_0x33678d) {
            _0x340e65['push'](_0x340e65['shift']());
        }
    }
}(a0_0x47c5, 0xd2e02));
function a0_0x3a17(_0x1a0d02, _0x41f368) {
    const _0x47c535 = a0_0x47c5();
    return a0_0x3a17 = function (_0x3a176e, _0x387621) {
        _0x3a176e = _0x3a176e - 0x8a;
        let _0x46f825 = _0x47c535[_0x3a176e];
        return _0x46f825;
    }, a0_0x3a17(_0x1a0d02, _0x41f368);
}
export const DataSourceEvents = {
    'ADD': 'add',
    'CHANGE': 'change',
    'REMOVE': 'remove',
    'CLEAR': 'clear'
};
export class DataSourceManager {
    constructor() {
        const _0x484eea = a0_0x3a17;
        this[_0x484eea(0x94)] = {}, this['_listeners'] = {};
    }
    ['on'](_0xa90475, _0x210677, _0x8cf5d6 = null) {
        const _0x247588 = a0_0x3a17;
        !this[_0x247588(0xa7)][_0xa90475] && (this[_0x247588(0xa7)][_0xa90475] = []);
        const _0x537c1d = _0x8cf5d6 === null ? null : Array[_0x247588(0x8f)](_0x8cf5d6) ? _0x8cf5d6 : [_0x8cf5d6], _0x41fd1a = {
                'callback': _0x210677,
                'ids': _0x537c1d
            };
        return this['_listeners'][_0xa90475]['push'](_0x41fd1a), () => this[_0x247588(0x8b)](_0xa90475, _0x210677, _0x8cf5d6);
    }
    ['off'](_0x4e3cfa, _0x29c3c5, _0x117b0f = null) {
        const _0x1b2607 = a0_0x3a17;
        if (!this[_0x1b2607(0xa7)][_0x4e3cfa])
            return;
        const _0x5a509c = _0x117b0f === null ? null : Array[_0x1b2607(0x8f)](_0x117b0f) ? _0x117b0f : [_0x117b0f], _0x35c009 = this['_listeners'][_0x4e3cfa][_0x1b2607(0xa4)](_0x1b0094 => {
                const _0x34111d = _0x1b2607;
                if (_0x1b0094[_0x34111d(0xaa)] !== _0x29c3c5)
                    return ![];
                if (_0x1b0094[_0x34111d(0xa9)] === null && _0x5a509c === null)
                    return !![];
                if (_0x1b0094[_0x34111d(0xa9)] === null || _0x5a509c === null)
                    return ![];
                return JSON[_0x34111d(0x90)](_0x1b0094[_0x34111d(0xa9)][_0x34111d(0x8c)]()) === JSON['stringify'](_0x5a509c[_0x34111d(0x8c)]());
            });
        _0x35c009 > -0x1 && this[_0x1b2607(0xa7)][_0x4e3cfa]['splice'](_0x35c009, 0x1);
    }
    ['_emit'](_0x5e02fe, _0x490ed4, _0xe59374, _0x6a0241 = ![]) {
        const _0x3997bd = a0_0x3a17, _0x17fdb3 = this[_0x3997bd(0xa7)][_0x5e02fe] || [];
        _0x17fdb3[_0x3997bd(0x96)](_0x5ebd21 => {
            const _0x2be758 = _0x3997bd;
            if (_0x5ebd21[_0x2be758(0xa9)] !== null && !_0x5ebd21[_0x2be758(0xa9)]['includes'](_0x490ed4))
                return;
            try {
                _0x5ebd21[_0x2be758(0xaa)](_0x490ed4, _0xe59374, _0x6a0241);
            } catch (_0x459d18) {
                console[_0x2be758(0xa8)]('Error\x20in\x20cache\x20event\x20listener\x20(' + _0x5e02fe + '):', _0x459d18);
            }
        });
    }
    [a0_0x2d76c2(0x92)](_0x5a6217, _0x49b27b) {
        const _0x4f6167 = a0_0x2d76c2;
        if (!_0x5a6217)
            return;
        const _0x25b84e = !!this[_0x4f6167(0x94)][_0x5a6217];
        this['_cache'][_0x5a6217] = _0x49b27b, !_0x25b84e ? this[_0x4f6167(0xa1)](DataSourceEvents[_0x4f6167(0x9f)], _0x5a6217, _0x49b27b) : this[_0x4f6167(0xa1)](DataSourceEvents[_0x4f6167(0xa3)], _0x5a6217, _0x49b27b);
    }
    [a0_0x2d76c2(0x8e)](_0x45b8eb) {
        const _0x2a548d = a0_0x2d76c2;
        return this[_0x2a548d(0x94)][_0x45b8eb] || null;
    }
    [a0_0x2d76c2(0xa0)](_0x3e828a) {
        const _0xcb720a = a0_0x2d76c2;
        return !!this[_0xcb720a(0x94)][_0x3e828a];
    }
    [a0_0x2d76c2(0x91)](_0x25c7fc, _0x27121c) {
        const _0x2c3908 = a0_0x2d76c2;
        if (!_0x25c7fc)
            return;
        const _0x179a9d = !!this[_0x2c3908(0x94)][_0x25c7fc];
        this[_0x2c3908(0x94)][_0x25c7fc] = _0x27121c, !_0x179a9d ? this[_0x2c3908(0xa1)](DataSourceEvents['ADD'], _0x25c7fc, _0x27121c) : this[_0x2c3908(0xa1)](DataSourceEvents[_0x2c3908(0xa3)], _0x25c7fc, _0x27121c);
    }
    [a0_0x2d76c2(0x9a)](_0x10dd79) {
        const _0x5e9d48 = a0_0x2d76c2;
        if (this['_cache'][_0x10dd79]) {
            const _0x3d97bc = this[_0x5e9d48(0x94)][_0x10dd79];
            delete this['_cache'][_0x10dd79], this[_0x5e9d48(0xa1)](DataSourceEvents[_0x5e9d48(0xae)], _0x10dd79, _0x3d97bc, ![]);
        }
    }
    [a0_0x2d76c2(0x99)]() {
        const _0x3dadde = a0_0x2d76c2;
        this[_0x3dadde(0x94)] = {}, this[_0x3dadde(0xa7)] = {}, this[_0x3dadde(0xa1)](DataSourceEvents[_0x3dadde(0xa2)], null, null, ![]);
    }
    get [a0_0x2d76c2(0x98)]() {
        const _0x5aff71 = a0_0x2d76c2;
        return Object[_0x5aff71(0xa6)](this[_0x5aff71(0x94)])[_0x5aff71(0x97)];
    }
}
export const data_source_manager = new DataSourceManager();