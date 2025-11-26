function a0_0x19d8(_0x4e4fb3, _0x4624f0) {
    const _0x3ae4d3 = a0_0x3ae4();
    return a0_0x19d8 = function (_0x19d849, _0x4f6af6) {
        _0x19d849 = _0x19d849 - 0x155;
        let _0x49dd2a = _0x3ae4d3[_0x19d849];
        return _0x49dd2a;
    }, a0_0x19d8(_0x4e4fb3, _0x4624f0);
}
function a0_0x3ae4() {
    const _0x24b151 = [
        '22888icPqsw',
        '3617474NrwKWY',
        '2127738JqfbuX',
        '6677850NrIsIT',
        '1305NfyeSN',
        '4646oohteX',
        '219cnPmQB',
        '64425uUwHQo',
        '1124919YFSCKj',
        '152USGFyi'
    ];
    a0_0x3ae4 = function () {
        return _0x24b151;
    };
    return a0_0x3ae4();
}
(function (_0x461f74, _0x26b82d) {
    const _0x266588 = a0_0x19d8, _0x3091c0 = _0x461f74();
    while (!![]) {
        try {
            const _0x1a5e5b = -parseInt(_0x266588(0x15b)) / 0x1 * (parseInt(_0x266588(0x15a)) / 0x2) + parseInt(_0x266588(0x15d)) / 0x3 + parseInt(_0x266588(0x15e)) / 0x4 * (parseInt(_0x266588(0x15c)) / 0x5) + -parseInt(_0x266588(0x157)) / 0x6 + parseInt(_0x266588(0x156)) / 0x7 + -parseInt(_0x266588(0x155)) / 0x8 * (-parseInt(_0x266588(0x159)) / 0x9) + -parseInt(_0x266588(0x158)) / 0xa;
            if (_0x1a5e5b === _0x26b82d)
                break;
            else
                _0x3091c0['push'](_0x3091c0['shift']());
        } catch (_0x44526f) {
            _0x3091c0['push'](_0x3091c0['shift']());
        }
    }
}(a0_0x3ae4, 0x40b7d));
function a0_0x33f4() {
    const _0x5bb28b = [
        'height',
        'data',
        '63800ZMkKDk',
        '2xxieCL',
        '635293obHXNJ',
        'json_config',
        '700049ooomRv',
        '1390025rZfKar',
        '15ggMiGx',
        'add',
        '32oiMdCv',
        '1105476yMyLxU',
        'svg_template',
        '1395495gmIwnU',
        '1950480GRhCSd'
    ];
    return a0_0x33f4 = function () {
        return _0x5bb28b;
    }, a0_0x33f4();
}
const a0_0x37f329 = a0_0x3143;
function a0_0x3143(_0x555e51, _0x18947f) {
    const _0x344ae7 = a0_0x33f4();
    return a0_0x3143 = function (_0x5e4396, _0x1bfb25) {
        _0x5e4396 = _0x5e4396 - 0x95;
        let _0x3876b7 = _0x344ae7[_0x5e4396];
        return _0x3876b7;
    }, a0_0x3143(_0x555e51, _0x18947f);
}
(function (_0x5d2c83, _0x189aae) {
    const _0x41eaeb = a0_0x3143, _0x5db5cc = _0x5d2c83();
    while (!![]) {
        try {
            const _0x10f718 = parseInt(_0x41eaeb(0x95)) / 0x1 * (-parseInt(_0x41eaeb(0xa3)) / 0x2) + -parseInt(_0x41eaeb(0x99)) / 0x3 * (-parseInt(_0x41eaeb(0xa2)) / 0x4) + parseInt(_0x41eaeb(0x98)) / 0x5 + parseInt(_0x41eaeb(0x9c)) / 0x6 + -parseInt(_0x41eaeb(0x97)) / 0x7 + -parseInt(_0x41eaeb(0x9b)) / 0x8 * (-parseInt(_0x41eaeb(0x9e)) / 0x9) + parseInt(_0x41eaeb(0x9f)) / 0xa;
            if (_0x10f718 === _0x189aae)
                break;
            else
                _0x5db5cc['push'](_0x5db5cc['shift']());
        } catch (_0x346fee) {
            _0x5db5cc['push'](_0x5db5cc['shift']());
        }
    }
}(a0_0x33f4, 0x97d91));
import { registry } from '@web/core/registry';
export function formatSvgTemlate(_0x4d83d6, _0x156a7d, _0xa9b2ec) {
    const _0x5e7203 = a0_0x3143;
    try {
        let _0x9fa961 = _0x4d83d6[_0x5e7203(0xa1)][_0x5e7203(0x9d)], _0x1df890 = JSON['parse'](_0x4d83d6[_0x5e7203(0xa1)][_0x5e7203(0x96)] || '{}');
        _0x156a7d && (_0x1df890['width'] = _0x156a7d), _0xa9b2ec && (_0x1df890[_0x5e7203(0xa0)] = _0xa9b2ec);
        let _0xf601e9 = { ..._0x1df890 }, _0x385996 = 'return `' + _0x9fa961 + '`;';
        const _0x37fe2d = new Function(...Object['keys'](_0xf601e9), _0x385996);
        let _0x419e19 = _0x37fe2d(...Object['values'](_0xf601e9));
        return _0x419e19;
    } catch (_0x5d7c10) {
        return console['error']('DynamicSVG: Template parsing failed, using original string:', _0x5d7c10), svgTemplate;
    }
    return '';
}
registry['category']('template_external')[a0_0x37f329(0x9a)]('formatSvgTemlate', formatSvgTemlate);