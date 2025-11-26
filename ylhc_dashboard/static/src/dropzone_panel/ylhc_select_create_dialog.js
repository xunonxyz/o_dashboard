(function (_0x4cfb78, _0x2965a6) {
    var _0x87b4f4 = a0_0x3b43, _0x1bb13b = _0x4cfb78();
    while (!![]) {
        try {
            var _0x2166a4 = -parseInt(_0x87b4f4(0x14b)) / 0x1 + parseInt(_0x87b4f4(0x14d)) / 0x2 * (parseInt(_0x87b4f4(0x148)) / 0x3) + -parseInt(_0x87b4f4(0x146)) / 0x4 + parseInt(_0x87b4f4(0x14c)) / 0x5 * (parseInt(_0x87b4f4(0x14a)) / 0x6) + -parseInt(_0x87b4f4(0x147)) / 0x7 + parseInt(_0x87b4f4(0x149)) / 0x8 + parseInt(_0x87b4f4(0x143)) / 0x9;
            if (_0x2166a4 === _0x2965a6)
                break;
            else
                _0x1bb13b['push'](_0x1bb13b['shift']());
        } catch (_0x20aaa5) {
            _0x1bb13b['push'](_0x1bb13b['shift']());
        }
    }
}(a0_0x4dee, 0x70185));
import { SelectCreateDialog } from '@web/views/view_dialogs/select_create_dialog';
function a0_0x4dee() {
    var _0x1af08a = [
        '44LbXKZa',
        '10111068OCoPkz',
        'setup',
        'bind',
        '1302828CFulSo',
        '695247yifGfo',
        '2865ISGlSS',
        '186800xVnKam',
        '12tTflUt',
        '356659idoooF',
        '182540ocxeZn'
    ];
    a0_0x4dee = function () {
        return _0x1af08a;
    };
    return a0_0x4dee();
}
import { patch } from '@web/core/utils/patch';
import { useSubEnv } from '@odoo/owl';
function a0_0x3b43(_0x5c0c71, _0x32eaf8) {
    var _0x4dee2c = a0_0x4dee();
    return a0_0x3b43 = function (_0x3b4385, _0x4886a4) {
        _0x3b4385 = _0x3b4385 - 0x143;
        var _0x39227f = _0x4dee2c[_0x3b4385];
        return _0x39227f;
    }, a0_0x3b43(_0x5c0c71, _0x32eaf8);
}
patch(SelectCreateDialog['prototype'], {
    'setup'() {
        var _0x533443 = a0_0x3b43;
        super[_0x533443(0x144)](), useSubEnv({ 'selectRecord': this['select'][_0x533443(0x145)](this) });
    }
});