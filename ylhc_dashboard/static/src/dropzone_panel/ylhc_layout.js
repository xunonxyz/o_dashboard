const a0_0x37a7ba = a0_0x360f;
(function (_0x8b543c, _0x9e2ff7) {
    const _0x2439cb = a0_0x360f, _0x459a4e = _0x8b543c();
    while (!![]) {
        try {
            const _0x225671 = parseInt(_0x2439cb(0x1da)) / 0x1 * (-parseInt(_0x2439cb(0x1ca)) / 0x2) + parseInt(_0x2439cb(0x1d8)) / 0x3 * (parseInt(_0x2439cb(0x1d4)) / 0x4) + -parseInt(_0x2439cb(0x1cc)) / 0x5 * (-parseInt(_0x2439cb(0x1d1)) / 0x6) + -parseInt(_0x2439cb(0x1d2)) / 0x7 * (-parseInt(_0x2439cb(0x1d6)) / 0x8) + -parseInt(_0x2439cb(0x1d0)) / 0x9 + -parseInt(_0x2439cb(0x1cb)) / 0xa + -parseInt(_0x2439cb(0x1d3)) / 0xb * (-parseInt(_0x2439cb(0x1d5)) / 0xc);
            if (_0x225671 === _0x9e2ff7)
                break;
            else
                _0x459a4e['push'](_0x459a4e['shift']());
        } catch (_0x146ef0) {
            _0x459a4e['push'](_0x459a4e['shift']());
        }
    }
}(a0_0x2b33, 0xb0347));
import { Layout } from '@web/search/layout';
import { patch } from '@web/core/utils/patch';
import { registry } from '@web/core/registry';
function a0_0x360f(_0x399b29, _0x17978a) {
    const _0x2b3359 = a0_0x2b33();
    return a0_0x360f = function (_0x360fbd, _0x34679c) {
        _0x360fbd = _0x360fbd - 0x1ca;
        let _0x1e5a40 = _0x2b3359[_0x360fbd];
        return _0x1e5a40;
    }, a0_0x360f(_0x399b29, _0x17978a);
}
patch(Layout['prototype'], {
    get 'dropzonePanel'() {
        const _0x52fed1 = a0_0x360f;
        if (this[_0x52fed1(0x1d7)][_0x52fed1(0x1d9)]['viewType'] == 'form')
            return ![];
        return this[_0x52fed1(0x1d7)][_0x52fed1(0x1d9)]['dropzone_panel'];
    },
    'getDropzoneComponent'() {
        const _0x4cde97 = a0_0x360f;
        let _0x3c96ba = this[_0x4cde97(0x1cf)];
        return registry[_0x4cde97(0x1cd)]('layout')['get'](_0x3c96ba);
    }
}), Layout[a0_0x37a7ba(0x1ce)][a0_0x37a7ba(0x1db)] = {
    ...Layout['prototype'][a0_0x37a7ba(0x1db)],
    'context': Object
};
function a0_0x2b33() {
    const _0x137443 = [
        '17ihMgVZ',
        'props',
        '135062nsdQiX',
        '7134860JtfPXT',
        '65CZZNMY',
        'category',
        'prototype',
        'dropzonePanel',
        '6103971QLzsZJ',
        '291468ldcsjT',
        '7vmzvAz',
        '3777818snTWga',
        '176dEUrRN',
        '72MoiUbm',
        '2441896FAyyQd',
        'env',
        '18006rjXTNH',
        'config'
    ];
    a0_0x2b33 = function () {
        return _0x137443;
    };
    return a0_0x2b33();
}