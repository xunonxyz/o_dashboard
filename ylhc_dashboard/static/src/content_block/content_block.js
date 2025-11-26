const a0_0xc76025 = a0_0x279b;
function a0_0x439a() {
    const _0x3be88b = [
        '44177hDVcRy',
        '227335nMQQtr',
        'add',
        'init',
        'view',
        'defaults',
        '503134lJmtrc',
        'classList',
        '_onThemeChanged',
        '1184428KdDaJJ',
        'backgroundColor',
        'addType',
        'getEnv',
        'getConfig',
        '4955706XhuJtz',
        '128zmVUiH',
        'bus',
        'removed',
        'contains',
        'bind',
        'addStyle',
        'addEventListener',
        'isComponent',
        'DomComponents',
        'themeChanged',
        '2307966BShFCB',
        '774362RzHMTu',
        'getType'
    ];
    a0_0x439a = function () {
        return _0x3be88b;
    };
    return a0_0x439a();
}
function a0_0x279b(_0x223096, _0x419157) {
    const _0x439aad = a0_0x439a();
    return a0_0x279b = function (_0x279bc1, _0x4373ca) {
        _0x279bc1 = _0x279bc1 - 0x15d;
        let _0x289e7d = _0x439aad[_0x279bc1];
        return _0x289e7d;
    }, a0_0x279b(_0x223096, _0x419157);
}
(function (_0x24fde0, _0x5b9ba4) {
    const _0x296302 = a0_0x279b, _0x36673a = _0x24fde0();
    while (!![]) {
        try {
            const _0x2a658d = -parseInt(_0x296302(0x16e)) / 0x1 + -parseInt(_0x296302(0x176)) / 0x2 + parseInt(_0x296302(0x16d)) / 0x3 + -parseInt(_0x296302(0x15d)) / 0x4 + parseInt(_0x296302(0x171)) / 0x5 + parseInt(_0x296302(0x162)) / 0x6 + parseInt(_0x296302(0x170)) / 0x7 * (parseInt(_0x296302(0x163)) / 0x8);
            if (_0x2a658d === _0x5b9ba4)
                break;
            else
                _0x36673a['push'](_0x36673a['shift']());
        } catch (_0x948d6a) {
            _0x36673a['push'](_0x36673a['shift']());
        }
    }
}(a0_0x439a, 0x66760));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
const builder = (_0x1c6a49, _0x3a1927 = {}) => {
    const _0x8e5c6b = a0_0x279b, _0x4d36d7 = _0x1c6a49[_0x8e5c6b(0x16b)], _0x410440 = _0x4d36d7[_0x8e5c6b(0x16f)]('default'), _0x71276f = _0x410440['model'], _0x579bf8 = _0x410440[_0x8e5c6b(0x174)];
    class _0x518d3a extends _0x71276f {
        constructor() {
            const _0x1828f6 = _0x8e5c6b;
            super(...arguments), this[_0x1828f6(0x178)] = this[_0x1828f6(0x16c)][_0x1828f6(0x167)](this);
            let _0x3166a9 = this['getEnv']();
            _0x3166a9[_0x1828f6(0x164)][_0x1828f6(0x169)]('dashboard_theme_changed', this[_0x1828f6(0x178)]);
        }
        get [_0x8e5c6b(0x175)]() {
            return {
                ...super['defaults'],
                'deletable': 0x0,
                'draggable': 0x0,
                'removable': 0x0,
                'selectable': 0x1,
                'hoverable': 0x1,
                'highlightable': 0x1,
                'copyable': ![]
            };
        }
        [_0x8e5c6b(0x160)]() {
            const _0x2d8b84 = _0x8e5c6b;
            let _0x22a952 = this['em'][_0x2d8b84(0x161)](), _0xe3b210 = _0x22a952['dashboard'];
            return _0xe3b210['env'];
        }
        [_0x8e5c6b(0x16c)](_0x4489fb) {
            const _0x30b7dd = _0x8e5c6b;
            this[_0x30b7dd(0x168)]({ 'background-color': _0x4489fb[_0x30b7dd(0x15e)] });
        }
        ['unbindEvents']() {
            const _0x3add0d = _0x8e5c6b;
            let _0x4ca6b5 = this[_0x3add0d(0x160)]();
            _0x4ca6b5[_0x3add0d(0x164)]['removeEventListener']('dashboard_theme_changed', this[_0x3add0d(0x178)]);
        }
        static [_0x8e5c6b(0x16a)](_0x1e836c) {
            const _0x1ae5a1 = _0x8e5c6b;
            if (_0x1e836c[_0x1ae5a1(0x177)] && _0x1e836c[_0x1ae5a1(0x177)][_0x1ae5a1(0x166)]('o_content'))
                return { 'type': 'content' };
            return ![];
        }
    }
    class _0xe84484 extends _0x579bf8 {
        ['init']() {
            const _0x174165 = _0x8e5c6b;
            super[_0x174165(0x173)]();
        }
        [_0x8e5c6b(0x165)]() {
            const _0x282b27 = _0x8e5c6b;
            super[_0x282b27(0x165)]();
        }
    }
    _0x4d36d7[_0x8e5c6b(0x15f)]('content', {
        'model': _0x518d3a,
        'view': _0xe84484
    });
};
BlockRegistry[a0_0xc76025(0x172)]('content_block', builder);