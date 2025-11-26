var a0_0x23ade1 = a0_0x18d6;
function a0_0x18d6(_0x15c641, _0x20d2d0) {
    var _0x2b6d9a = a0_0x2b6d();
    return a0_0x18d6 = function (_0x18d61d, _0x4635c0) {
        _0x18d61d = _0x18d61d - 0x1ab;
        var _0x4ff9a3 = _0x2b6d9a[_0x18d61d];
        return _0x4ff9a3;
    }, a0_0x18d6(_0x15c641, _0x20d2d0);
}
(function (_0x120c95, _0x107bbf) {
    var _0x144e46 = a0_0x18d6, _0x36b28b = _0x120c95();
    while (!![]) {
        try {
            var _0x403574 = parseInt(_0x144e46(0x1ba)) / 0x1 * (-parseInt(_0x144e46(0x1b4)) / 0x2) + parseInt(_0x144e46(0x1b5)) / 0x3 + parseInt(_0x144e46(0x1b1)) / 0x4 + -parseInt(_0x144e46(0x1b8)) / 0x5 * (-parseInt(_0x144e46(0x1b6)) / 0x6) + -parseInt(_0x144e46(0x1bb)) / 0x7 * (parseInt(_0x144e46(0x1ab)) / 0x8) + parseInt(_0x144e46(0x1af)) / 0x9 + -parseInt(_0x144e46(0x1b9)) / 0xa * (parseInt(_0x144e46(0x1ac)) / 0xb);
            if (_0x403574 === _0x107bbf)
                break;
            else
                _0x36b28b['push'](_0x36b28b['shift']());
        } catch (_0x229e9c) {
            _0x36b28b['push'](_0x36b28b['shift']());
        }
    }
}(a0_0x2b6d, 0xf35f8));
import { View } from '@web/views/view';
import { patch } from '@web/core/utils/patch';
import { useSubEnv } from '@odoo/owl';
function a0_0x2b6d() {
    var _0x51d938 = [
        '2003646qzqqim',
        '5559576OrkzmA',
        '2068998AXLURX',
        'config',
        '10umCwhg',
        '50tfOIhF',
        '1PghAfg',
        '1764aRClZH',
        '60752jAVXVB',
        '2851761jUgUlD',
        'context',
        'setup',
        '14847444XUBuik',
        'dropzone_panel',
        '4064192zyAZUC',
        'env',
        'prototype'
    ];
    a0_0x2b6d = function () {
        return _0x51d938;
    };
    return a0_0x2b6d();
}
patch(View[a0_0x23ade1(0x1b3)], {
    'setup'() {
        var _0x10ae9c = a0_0x23ade1;
        super[_0x10ae9c(0x1ae)](), useSubEnv({
            'config': {
                ...this[_0x10ae9c(0x1b2)][_0x10ae9c(0x1b7)],
                'dropzone_panel': this['props'][_0x10ae9c(0x1ad)]?.[_0x10ae9c(0x1b0)] || ![]
            }
        });
    }
});