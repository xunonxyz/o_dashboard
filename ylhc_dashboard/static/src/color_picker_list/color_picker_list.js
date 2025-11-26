const a0_0x58f404 = a0_0x3bd4;
(function (_0x3119cd, _0x1b2ffb) {
    const _0x476b8f = a0_0x3bd4, _0x6dcf41 = _0x3119cd();
    while (!![]) {
        try {
            const _0x50c41c = -parseInt(_0x476b8f(0xeb)) / 0x1 + parseInt(_0x476b8f(0xfc)) / 0x2 * (parseInt(_0x476b8f(0xf8)) / 0x3) + -parseInt(_0x476b8f(0xf9)) / 0x4 + parseInt(_0x476b8f(0xe9)) / 0x5 + parseInt(_0x476b8f(0xf3)) / 0x6 * (parseInt(_0x476b8f(0xec)) / 0x7) + -parseInt(_0x476b8f(0xfb)) / 0x8 + parseInt(_0x476b8f(0xf2)) / 0x9;
            if (_0x50c41c === _0x1b2ffb)
                break;
            else
                _0x6dcf41['push'](_0x6dcf41['shift']());
        } catch (_0x4698c2) {
            _0x6dcf41['push'](_0x6dcf41['shift']());
        }
    }
}(a0_0x26c7, 0x44dad));
import { _lt } from '@web/core/l10n/translation';
import {
    Component,
    useState,
    toRaw
} from '@odoo/owl';
function a0_0x3bd4(_0xda8967, _0x45b228) {
    const _0x26c72e = a0_0x26c7();
    return a0_0x3bd4 = function (_0x3bd44f, _0x166a02) {
        _0x3bd44f = _0x3bd44f - 0xe8;
        let _0x572e03 = _0x26c72e[_0x3bd44f];
        return _0x572e03;
    }, a0_0x3bd4(_0xda8967, _0x45b228);
}
import a0_0x1ce110 from '../color_picker/color_picker';
export default class YlhcColorPickerList extends Component {
    [a0_0x58f404(0xf5)]() {
        const _0x1757a5 = a0_0x58f404;
        let _0x7b8398 = [];
        if (this[_0x1757a5(0xee)]['colors'])
            for (let _0xae6d63 = 0x0; _0xae6d63 < this[_0x1757a5(0xee)][_0x1757a5(0xfd)][_0x1757a5(0xef)]; _0xae6d63++) {
                _0x7b8398['push']({
                    'color': this['props'][_0x1757a5(0xfd)][_0xae6d63],
                    'index': _0xae6d63
                });
            }
        this[_0x1757a5(0xf7)] = useState({ 'colors': _0x7b8398 });
    }
    ['addColor']() {
        const _0x2ea08c = a0_0x58f404;
        this[_0x2ea08c(0xf7)][_0x2ea08c(0xfd)]['push']({
            'color': '#333333',
            'index': this['state'][_0x2ea08c(0xfd)][_0x2ea08c(0xef)]
        }), this['props'][_0x2ea08c(0xfa)] && this[_0x2ea08c(0xee)][_0x2ea08c(0xfa)](toRaw(this['getColors']()));
    }
    ['getColors']() {
        const _0x2bab47 = a0_0x58f404;
        let _0x4e8452 = [];
        for (let _0x3da4a8 = 0x0; _0x3da4a8 < this[_0x2bab47(0xf7)][_0x2bab47(0xfd)][_0x2bab47(0xef)]; _0x3da4a8++) {
            _0x4e8452[_0x2bab47(0xe8)](this[_0x2bab47(0xf7)][_0x2bab47(0xfd)][_0x3da4a8][_0x2bab47(0xed)]);
        }
        return _0x4e8452;
    }
    [a0_0x58f404(0xf6)]() {
        const _0x3ea7f4 = a0_0x58f404;
        this[_0x3ea7f4(0xf7)][_0x3ea7f4(0xfd)][_0x3ea7f4(0xfe)](), this['props'][_0x3ea7f4(0xfa)] && this['props']['onChange'](toRaw(this['state'][_0x3ea7f4(0xf1)]()));
    }
    [a0_0x58f404(0xea)](_0x1a2b20, _0x36a561) {
        const _0x2eb48a = a0_0x58f404;
        _0x1a2b20[_0x2eb48a(0xed)] = _0x36a561, this[_0x2eb48a(0xee)][_0x2eb48a(0xfa)] && this[_0x2eb48a(0xee)][_0x2eb48a(0xfa)](toRaw(this['getColors']()));
    }
}
function a0_0x26c7() {
    const _0x483b8c = [
        '245382zoEuqH',
        'template',
        'setup',
        'removeColor',
        'state',
        '1068LLSIAw',
        '1298424UjmzWC',
        'onChange',
        '1935952CcASDj',
        '2682JOUcYH',
        'colors',
        'pop',
        'push',
        '418680NWbUPF',
        'onColorChanged',
        '213185vpFqVO',
        '63dxCvQy',
        'color',
        'props',
        'length',
        'components',
        'getColors',
        '1193481Cbmcix'
    ];
    a0_0x26c7 = function () {
        return _0x483b8c;
    };
    return a0_0x26c7();
}
;
YlhcColorPickerList['props'] = {
    'colors': {
        'type': Array,
        'optional': 0x1
    },
    'onChange': {
        'type': Function,
        'optional': !![]
    },
    'title': {
        'type': String,
        'optional': 0x1
    },
    'canDisable': {
        'type': Boolean,
        'optional': 0x1
    },
    'enabled': {
        'type': Boolean,
        'optional': 0x1
    }
}, YlhcColorPickerList[a0_0x58f404(0xf0)] = { 'YlhcColorPicker': a0_0x1ce110 }, YlhcColorPickerList[a0_0x58f404(0xf4)] = 'ylhc_dashboard.color_picker_list';