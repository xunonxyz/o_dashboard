var a0_0xf90f88 = a0_0x2603;
(function (_0x460408, _0x1da7e0) {
    var _0x5f4ee8 = a0_0x2603, _0xb1ee4e = _0x460408();
    while (!![]) {
        try {
            var _0x289763 = -parseInt(_0x5f4ee8(0xb3)) / 0x1 + parseInt(_0x5f4ee8(0xab)) / 0x2 + -parseInt(_0x5f4ee8(0xb1)) / 0x3 + -parseInt(_0x5f4ee8(0xb2)) / 0x4 + parseInt(_0x5f4ee8(0xb4)) / 0x5 * (parseInt(_0x5f4ee8(0xad)) / 0x6) + -parseInt(_0x5f4ee8(0xb0)) / 0x7 * (-parseInt(_0x5f4ee8(0xaf)) / 0x8) + parseInt(_0x5f4ee8(0xa9)) / 0x9 * (parseInt(_0x5f4ee8(0xa8)) / 0xa);
            if (_0x289763 === _0x1da7e0)
                break;
            else
                _0xb1ee4e['push'](_0xb1ee4e['shift']());
        } catch (_0x4e215b) {
            _0xb1ee4e['push'](_0xb1ee4e['shift']());
        }
    }
}(a0_0x4d14, 0x919b4));
import { _lt } from '@web/core/l10n/translation';
import {
    Component,
    useState
} from '@odoo/owl';
function a0_0x4d14() {
    var _0x350da0 = [
        '1580446JEtHCU',
        'props',
        '185622zNrLOx',
        'template',
        '8SZJLMV',
        '8212036RwcDIP',
        '2753799QQTBav',
        '4364388ewuJMh',
        '687786YzZHtC',
        '35ZQrTRI',
        '10covCks',
        '10019610TJrPSD',
        'state'
    ];
    a0_0x4d14 = function () {
        return _0x350da0;
    };
    return a0_0x4d14();
}
export default class YlhcConfigNumber extends Component {
    ['setup']() {
        var _0x365722 = a0_0x2603;
        this[_0x365722(0xaa)] = useState({ 'value': this[_0x365722(0xac)]['value'] });
    }
}
function a0_0x2603(_0x23cea5, _0x1c5203) {
    var _0x4d1489 = a0_0x4d14();
    return a0_0x2603 = function (_0x2603d5, _0x231811) {
        _0x2603d5 = _0x2603d5 - 0xa8;
        var _0x5bc15d = _0x4d1489[_0x2603d5];
        return _0x5bc15d;
    }, a0_0x2603(_0x23cea5, _0x1c5203);
}
;
YlhcConfigNumber[a0_0xf90f88(0xac)] = {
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
    },
    'value': { 'optional': 0x1 },
    'onChange': {
        'type': Function,
        'optional': !![]
    },
    'onChangeEnabled': {
        'type': Function,
        'optional': !![]
    }
}, YlhcConfigNumber['defaultProps'] = {
    'canDisable': ![],
    'enabled': !![],
    'onChangeEnabled': () => {
    }
}, YlhcConfigNumber[a0_0xf90f88(0xae)] = 'ylhc_dashboard.config_number';