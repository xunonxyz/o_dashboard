/** @odoo-module */
const a0_0x15e8d8 = a0_0x2f33;
function a0_0x2ae2() {
    const _0x35d44 = [
        'type',
        'px\x20',
        '1FNMKiN',
        'fontStyle',
        '926088iMiEHg',
        'setAttribute',
        'computedStyle',
        '1157474EyetLO',
        '93513cfuTDy',
        'crossOrigin',
        'max',
        'appendWatermark',
        'join',
        '372zxpMyc',
        'referrerPolicy',
        'calc(100%\x20-\x20',
        'observe',
        'getMarkSize',
        'height',
        'disconnect',
        '154136dxaVMN',
        'observer',
        '3364432klvOia',
        'backgroundPosition',
        'value',
        '26437570meTjXX',
        'zIndex',
        'px)',
        'remove',
        'src',
        ' from ',
        'restore',
        'measureText',
        'save',
        'ceil',
        'map',
        'fillText',
        'defaultProps',
        'waterMarkEl',
        'removedNodes',
        'fontWeight',
        'stopObservation',
        '234yPHIZF',
        'containerRef',
        'px/',
        'toDataURL',
        'onload',
        'url(\x27',
        'left',
        'forEach',
        'textAlign',
        'width',
        'getContext',
        'toLowerCase',
        'state',
        'target',
        'offset',
        'props',
        'append',
        'isArray',
        'gap',
        'fontSize',
        'color',
        '5993230zAAJUx',
        'fillTexts',
        'warterMarkEl',
        'renderWatermark',
        'destroyWatermark',
        'drawImage',
        'createElement',
        'length',
        'fillStyle',
        'setupMutationObserver',
        'devicePixelRatio',
        'rotate',
        'font',
        'translate',
        'fontFamily'
    ];
    a0_0x2ae2 = function () {
        return _0x35d44;
    };
    return a0_0x2ae2();
}
(function (_0x2c4226, _0x150021) {
    const _0x4ce585 = a0_0x2f33, _0x7bb3da = _0x2c4226();
    while (!![]) {
        try {
            const _0x107ee1 = -parseInt(_0x4ce585(0x11e)) / 0x1 * (-parseInt(_0x4ce585(0x123)) / 0x2) + parseInt(_0x4ce585(0x120)) / 0x3 + parseInt(_0x4ce585(0x132)) / 0x4 + parseInt(_0x4ce585(0x15b)) / 0x5 + -parseInt(_0x4ce585(0x129)) / 0x6 * (-parseInt(_0x4ce585(0x124)) / 0x7) + parseInt(_0x4ce585(0x130)) / 0x8 * (-parseInt(_0x4ce585(0x146)) / 0x9) + -parseInt(_0x4ce585(0x135)) / 0xa;
            if (_0x107ee1 === _0x150021)
                break;
            else
                _0x7bb3da['push'](_0x7bb3da['shift']());
        } catch (_0x1b3fe9) {
            _0x7bb3da['push'](_0x7bb3da['shift']());
        }
    }
}(a0_0x2ae2, 0x951ba));
import {
    Component,
    useState,
    useRef,
    useEffect
} from '@odoo/owl';
const BaseSize = 0x2, FontGap = 0x3;
function toLowercaseSeparator(_0x3ce653) {
    const _0x4e2893 = a0_0x2f33;
    return _0x3ce653['replace'](/([A-Z])/g, '-$1')[_0x4e2893(0x151)]();
}
function getStyleStr(_0x2a4376) {
    const _0x57c60f = a0_0x2f33;
    return Object['keys'](_0x2a4376)[_0x57c60f(0x13f)](_0x1755fb => toLowercaseSeparator(_0x1755fb) + ':\x20' + _0x2a4376[_0x1755fb] + ';')[_0x57c60f(0x128)](' ');
}
function a0_0x2f33(_0x5e0e99, _0x504ac2) {
    const _0x2ae218 = a0_0x2ae2();
    return a0_0x2f33 = function (_0x2f3339, _0x30ea7e) {
        _0x2f3339 = _0x2f3339 - 0x119;
        let _0x4cf210 = _0x2ae218[_0x2f3339];
        return _0x4cf210;
    }, a0_0x2f33(_0x5e0e99, _0x504ac2);
}
function getPixelRatio() {
    const _0x386765 = a0_0x2f33;
    return window[_0x386765(0x165)] || 0x1;
}
function rotateWatermark(_0x13b62c, _0x155bcb, _0x43ae28, _0x36abd5) {
    const _0x337cf3 = a0_0x2f33;
    _0x13b62c[_0x337cf3(0x11a)](_0x155bcb, _0x43ae28), _0x13b62c[_0x337cf3(0x166)](Math['PI'] / 0xb4 * Number(_0x36abd5)), _0x13b62c[_0x337cf3(0x11a)](-_0x155bcb, -_0x43ae28);
}
function reRendering(_0x4ce365, _0x2268f6) {
    const _0x205d2b = a0_0x2f33;
    let _0xc645c2 = ![];
    return _0x4ce365['removedNodes'][_0x205d2b(0x162)] && (_0xc645c2 = Array[_0x205d2b(0x13a)](_0x4ce365[_0x205d2b(0x143)])['some'](_0x4065d5 => _0x4065d5 === _0x2268f6)), _0x4ce365[_0x205d2b(0x11c)] === 'attributes' && _0x4ce365[_0x205d2b(0x153)] === _0x2268f6 && (_0xc645c2 = !![]), _0xc645c2;
}
export class Watermark extends Component {
    static ['template'] = 'web.Watermark';
    static ['props'] = {
        'zIndex': {
            'type': Number,
            'optional': !![]
        },
        'rotate': {
            'type': Number,
            'optional': !![]
        },
        'width': {
            'type': Number,
            'optional': !![]
        },
        'height': {
            'type': Number,
            'optional': !![]
        },
        'image': {
            'type': String,
            'optional': !![]
        },
        'content': {
            'type': [
                String,
                Array
            ],
            'optional': !![]
        },
        'font': {
            'type': Object,
            'optional': !![]
        },
        'rootClassName': {
            'type': String,
            'optional': !![]
        },
        'gap': {
            'type': Array,
            'optional': !![]
        },
        'offset': {
            'type': Array,
            'optional': !![]
        }
    };
    static [a0_0x15e8d8(0x141)] = {
        'zIndex': 0x9,
        'rotate': -0x16,
        'font': {},
        'gap': [
            0x64,
            0x64
        ]
    };
    ['setup']() {
        const _0x10b759 = a0_0x15e8d8;
        this[_0x10b759(0x147)] = useRef('containerRef'), this[_0x10b759(0x15d)] = null, this[_0x10b759(0x152)] = useState({ 'stopObservation': ![] }), this[_0x10b759(0x131)] = null, useEffect(_0x99b8ed => {
            const _0x17d73d = _0x10b759;
            _0x99b8ed && (this[_0x17d73d(0x164)](_0x99b8ed), this[_0x17d73d(0x15e)](_0x99b8ed));
        }, () => [this[_0x10b759(0x147)]['el']]), useEffect(() => {
            const _0x4f6023 = _0x10b759;
            containerRef[_0x4f6023(0x134)] && this[_0x4f6023(0x15e)](containerRef[_0x4f6023(0x134)], watermarkRef);
        }, [this['props']]), useEffect(() => {
            return () => {
                const _0x4c0c9b = a0_0x2f33;
                this['destroyWatermark'](this['waterMarkEl']), this[_0x4c0c9b(0x131)] && this[_0x4c0c9b(0x131)][_0x4c0c9b(0x12f)]();
            };
        }, []);
    }
    [a0_0x15e8d8(0x164)](_0x8b301e) {
        const _0x1005ba = a0_0x15e8d8;
        this[_0x1005ba(0x131)] = new MutationObserver(_0x10a38e => {
            const _0x46151d = _0x1005ba;
            if (this[_0x46151d(0x152)]['stopObservation'])
                return;
            _0x10a38e[_0x46151d(0x14d)](_0x16bdd5 => {
                const _0x546592 = _0x46151d;
                reRendering(_0x16bdd5, this['waterMarkEl']) && (this[_0x546592(0x15f)](this[_0x546592(0x142)]), this['renderWatermark'](_0x8b301e));
            });
        }), _0x8b301e && this['observer'][_0x1005ba(0x12c)](_0x8b301e, {
            'attributes': !![],
            'subtree': !![],
            'childList': !![],
            'attributeFilter': [
                'style',
                'class'
            ]
        });
    }
    get [a0_0x15e8d8(0x122)]() {
        const _0xf17fa = a0_0x15e8d8, _0x5e887e = this[_0xf17fa(0x155)][_0xf17fa(0x158)][0x0] ?? 0x64, _0x119ca4 = this[_0xf17fa(0x155)]['gap'][0x1] ?? 0x64, _0x57fc12 = _0x5e887e / 0x2, _0x39874b = _0x119ca4 / 0x2, _0x23628b = this[_0xf17fa(0x155)][_0xf17fa(0x154)]?.[0x0] ?? _0x57fc12, _0x214907 = this[_0xf17fa(0x155)][_0xf17fa(0x154)]?.[0x1] ?? _0x39874b, _0x1548f6 = {
                'zIndex': this[_0xf17fa(0x155)][_0xf17fa(0x136)],
                'position': 'absolute',
                'left': 0x0,
                'top': 0x0,
                'width': '100%',
                'height': '100%',
                'pointerEvents': 'none',
                'backgroundRepeat': 'repeat'
            };
        let _0x2ce452 = _0x23628b - _0x57fc12, _0x146c61 = _0x214907 - _0x39874b;
        return _0x2ce452 > 0x0 && (_0x1548f6[_0xf17fa(0x14c)] = _0x2ce452 + 'px', _0x1548f6[_0xf17fa(0x14f)] = _0xf17fa(0x12b) + _0x2ce452 + _0xf17fa(0x137), _0x2ce452 = 0x0), _0x146c61 > 0x0 && (_0x1548f6['top'] = _0x146c61 + 'px', _0x1548f6[_0xf17fa(0x12e)] = _0xf17fa(0x12b) + _0x146c61 + 'px)', _0x146c61 = 0x0), _0x1548f6[_0xf17fa(0x133)] = _0x2ce452 + _0xf17fa(0x11d) + _0x146c61 + 'px', _0x1548f6;
    }
    [a0_0x15e8d8(0x15f)]() {
        const _0x18f156 = a0_0x15e8d8;
        this[_0x18f156(0x142)] && (this[_0x18f156(0x142)][_0x18f156(0x138)](), this[_0x18f156(0x142)] = null);
    }
    [a0_0x15e8d8(0x12d)](_0x291480) {
        const _0x1d0f9f = a0_0x15e8d8;
        let _0x172b0e = 0x78, _0x59221f = 0x40;
        const {
            content: _0x66b9da,
            image: _0xf2d87d,
            width: _0xf9e172,
            height: _0x23651f,
            font: _0x437abd
        } = this[_0x1d0f9f(0x155)];
        if (!_0xf2d87d && _0x291480[_0x1d0f9f(0x13c)]) {
            _0x291480[_0x1d0f9f(0x119)] = Number(_0x437abd[_0x1d0f9f(0x159)] || 0x10) + _0x1d0f9f(0x11d) + (_0x437abd['fontFamily'] || 'sans-serif');
            const _0x3d46e2 = Array['isArray'](_0x66b9da) ? _0x66b9da : [_0x66b9da], _0x18a9c1 = _0x3d46e2[_0x1d0f9f(0x13f)](_0x4d0f48 => _0x291480[_0x1d0f9f(0x13c)](_0x4d0f48)[_0x1d0f9f(0x14f)]);
            _0x172b0e = Math[_0x1d0f9f(0x13e)](Math[_0x1d0f9f(0x126)](..._0x18a9c1)), _0x59221f = Number(_0x437abd[_0x1d0f9f(0x159)] || 0x10) * _0x3d46e2[_0x1d0f9f(0x162)] + (_0x3d46e2[_0x1d0f9f(0x162)] - 0x1) * FontGap;
        }
        return [
            _0xf9e172 ?? _0x172b0e,
            _0x23651f ?? _0x59221f
        ];
    }
    ['fillTexts'](_0x42e2d8, _0x2fe631, _0x7b075e, _0xecfbcf, _0x4f0e91) {
        const _0xe1848f = a0_0x15e8d8, _0x4e87b6 = getPixelRatio(), {
                content: _0x412f64,
                font: _0x4f972d
            } = this[_0xe1848f(0x155)], _0x34d6a6 = Number(_0x4f972d[_0xe1848f(0x159)] || 0x10) * _0x4e87b6;
        _0x42e2d8[_0xe1848f(0x119)] = (_0x4f972d[_0xe1848f(0x11f)] || 'normal') + '\x20normal\x20' + (_0x4f972d[_0xe1848f(0x144)] || 'normal') + '\x20' + _0x34d6a6 + _0xe1848f(0x148) + _0x4f0e91 + 'px\x20' + (_0x4f972d[_0xe1848f(0x11b)] || 'sans-serif'), _0x42e2d8[_0xe1848f(0x163)] = _0x4f972d[_0xe1848f(0x15a)] || '#000000', _0x42e2d8[_0xe1848f(0x14e)] = 'center', _0x42e2d8['textBaseline'] = 'top', _0x42e2d8[_0xe1848f(0x11a)](_0xecfbcf / 0x2, 0x0);
        const _0x52affe = Array[_0xe1848f(0x157)](_0x412f64) ? _0x412f64 : [_0x412f64];
        _0x52affe?.[_0xe1848f(0x14d)]((_0x139d81, _0x39602b) => {
            const _0x26c3c4 = _0xe1848f;
            _0x42e2d8[_0x26c3c4(0x140)](_0x139d81 ?? '', _0x2fe631, _0x7b075e + _0x39602b * (_0x34d6a6 + FontGap * _0x4e87b6));
        });
    }
    [a0_0x15e8d8(0x127)](_0x7a4d77, _0x1d0e49, _0x5b7dc8) {
        const _0x4a122a = a0_0x15e8d8;
        _0x5b7dc8 && this['waterMarkEl'] && (this[_0x4a122a(0x152)][_0x4a122a(0x145)] = !![], this[_0x4a122a(0x142)]['setAttribute']('style', getStyleStr({
            ...this['computedStyle'],
            'backgroundImage': _0x4a122a(0x14b) + _0x7a4d77 + '\x27)',
            'backgroundSize': (this['props'][_0x4a122a(0x158)][0x0] + _0x1d0e49) * BaseSize + 'px'
        })), _0x5b7dc8[_0x4a122a(0x156)](this[_0x4a122a(0x142)]), setTimeout(() => {
            this['state']['stopObservation'] = ![];
        }));
    }
    [a0_0x15e8d8(0x15e)](_0x1625c3) {
        const _0x4eeea4 = a0_0x15e8d8, _0x8c9bfa = document['createElement']('canvas'), _0x554601 = _0x8c9bfa[_0x4eeea4(0x150)]('2d'), {
                image: _0x3e0b53,
                rotate: rotate = -0x16,
                gap: _0xe37b2e
            } = this[_0x4eeea4(0x155)];
        if (_0x554601) {
            !this[_0x4eeea4(0x142)] && (this[_0x4eeea4(0x142)] = document[_0x4eeea4(0x161)]('div'));
            const _0x30c18d = getPixelRatio(), [_0x31bf4c, _0x3dd373] = this[_0x4eeea4(0x12d)](_0x554601), _0x509553 = (_0xe37b2e[0x0] + _0x31bf4c) * _0x30c18d, _0x2164f5 = (_0xe37b2e[0x1] + _0x3dd373) * _0x30c18d;
            _0x8c9bfa[_0x4eeea4(0x121)]('width', _0x509553 * BaseSize + 'px'), _0x8c9bfa[_0x4eeea4(0x121)]('height', _0x2164f5 * BaseSize + 'px');
            const _0xae848 = _0xe37b2e[0x0] * _0x30c18d / 0x2, _0x304002 = _0xe37b2e[0x1] * _0x30c18d / 0x2, _0xe05aa0 = _0x31bf4c * _0x30c18d, _0x40a377 = _0x3dd373 * _0x30c18d, _0x276ba1 = (_0xe05aa0 + _0xe37b2e[0x0] * _0x30c18d) / 0x2, _0x5351b5 = (_0x40a377 + _0xe37b2e[0x1] * _0x30c18d) / 0x2, _0x1b2fb2 = _0xae848 + _0x509553, _0x561d7f = _0x304002 + _0x2164f5, _0x19a06c = _0x276ba1 + _0x509553, _0x5a74b0 = _0x5351b5 + _0x2164f5;
            _0x554601[_0x4eeea4(0x13d)](), rotateWatermark(_0x554601, _0x276ba1, _0x5351b5, rotate);
            if (_0x3e0b53) {
                const _0x249265 = new Image();
                _0x249265[_0x4eeea4(0x14a)] = () => {
                    const _0x453c25 = _0x4eeea4;
                    _0x554601[_0x453c25(0x160)](_0x249265, _0xae848, _0x304002, _0xe05aa0, _0x40a377), _0x554601[_0x453c25(0x13b)](), rotateWatermark(_0x554601, _0x19a06c, _0x5a74b0, rotate), _0x554601[_0x453c25(0x160)](_0x249265, _0x1b2fb2, _0x561d7f, _0xe05aa0, _0x40a377), this[_0x453c25(0x127)](_0x8c9bfa['toDataURL'](), _0x31bf4c, _0x1625c3);
                }, _0x249265[_0x4eeea4(0x125)] = 'anonymous', _0x249265[_0x4eeea4(0x12a)] = 'no-referrer', _0x249265[_0x4eeea4(0x139)] = _0x3e0b53;
            } else
                this[_0x4eeea4(0x15c)](_0x554601, _0xae848, _0x304002, _0xe05aa0, _0x40a377), _0x554601['restore'](), rotateWatermark(_0x554601, _0x19a06c, _0x5a74b0, rotate), this[_0x4eeea4(0x15c)](_0x554601, _0x1b2fb2, _0x561d7f, _0xe05aa0, _0x40a377), this[_0x4eeea4(0x127)](_0x8c9bfa[_0x4eeea4(0x149)](), _0x31bf4c, _0x1625c3, watermarkRef);
        }
    }
}