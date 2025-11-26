/** @odoo-module */
var a0_0x44ffdf = a0_0x1c2b;
(function (_0x2acc18, _0x16bcd9) {
    var _0x6bb9e1 = a0_0x1c2b, _0x1efe3d = _0x2acc18();
    while (!![]) {
        try {
            var _0x4e2599 = -parseInt(_0x6bb9e1(0x100)) / 0x1 + parseInt(_0x6bb9e1(0x113)) / 0x2 * (parseInt(_0x6bb9e1(0x107)) / 0x3) + parseInt(_0x6bb9e1(0x10d)) / 0x4 + parseInt(_0x6bb9e1(0x109)) / 0x5 * (-parseInt(_0x6bb9e1(0x10c)) / 0x6) + -parseInt(_0x6bb9e1(0x104)) / 0x7 * (-parseInt(_0x6bb9e1(0x10b)) / 0x8) + -parseInt(_0x6bb9e1(0x103)) / 0x9 * (-parseInt(_0x6bb9e1(0x112)) / 0xa) + -parseInt(_0x6bb9e1(0x106)) / 0xb;
            if (_0x4e2599 === _0x16bcd9)
                break;
            else
                _0x1efe3d['push'](_0x1efe3d['shift']());
        } catch (_0x43e08a) {
            _0x1efe3d['push'](_0x1efe3d['shift']());
        }
    }
}(a0_0x2dfd, 0xe2245));
import {
    Component,
    useState
} from '@odoo/owl';
function a0_0x2dfd() {
    var _0x42b040 = [
        'field',
        '1351981OevJpQ',
        'state',
        'setup',
        '18xNtAjR',
        '2331RKEQeX',
        'components',
        '6250266IQSdZw',
        '103071mrCRGp',
        'value',
        '235TVqDNJ',
        'template',
        '23568IxKIZc',
        '15222GMULfe',
        '1448168YlKVDi',
        'defaultProps',
        'getDomain',
        'onSelect',
        'domain',
        '4162160SgqwSh',
        '46VcBADF',
        'isToMany',
        'props'
    ];
    a0_0x2dfd = function () {
        return _0x42b040;
    };
    return a0_0x2dfd();
}
function a0_0x1c2b(_0x58ea3f, _0x2e879e) {
    var _0x2dfd90 = a0_0x2dfd();
    return a0_0x1c2b = function (_0x1c2bd8, _0x3af0d8) {
        _0x1c2bd8 = _0x1c2bd8 - 0xfd;
        var _0x2064b2 = _0x2dfd90[_0x1c2bd8];
        return _0x2064b2;
    }, a0_0x1c2b(_0x58ea3f, _0x2e879e);
}
import { Many2XAutocomplete } from '@web/views/fields/relational_utils';
import { _t } from '@web/core/l10n/translation';
export class ManaX2manyWrapper extends Component {
    static [a0_0x44ffdf(0x10a)] = 'ylhc_dashboard.x2many_wrapper';
    static [a0_0x44ffdf(0x105)] = { 'Many2XAutocomplete': Many2XAutocomplete };
    static [a0_0x44ffdf(0xfe)] = {
        'resModel': String,
        'context': {
            'type': Object,
            'optional': !![]
        },
        'domain': {
            'type': Array,
            'optional': !![]
        },
        'value': {
            'type': Object,
            'optional': !![]
        },
        'onSelect': {
            'type': Function,
            'optional': !![]
        },
        'isToMany': {
            'type': Boolean,
            'optional': !![]
        }
    };
    static [a0_0x44ffdf(0x10e)] = {
        'context': {},
        'domain': [],
        'value': {},
        'onSelect': () => {
        },
        'isToMany': ![]
    };
    [a0_0x44ffdf(0x102)]() {
        var _0xa21363 = a0_0x44ffdf;
        super[_0xa21363(0x102)](), this[_0xa21363(0x101)] = useState({ 'field': this[_0xa21363(0xfe)][_0xa21363(0x108)] });
    }
    [a0_0x44ffdf(0x10f)]() {
        var _0x1133ed = a0_0x44ffdf;
        return this[_0x1133ed(0xfe)][_0x1133ed(0x111)] || [];
    }
    [a0_0x44ffdf(0x110)](_0x39355e) {
        var _0x28578f = a0_0x44ffdf;
        this['props'][_0x28578f(0xfd)] ? _0x39355e ? this[_0x28578f(0x101)][_0x28578f(0xff)] = _0x39355e : this[_0x28578f(0x101)][_0x28578f(0xff)] = [] : _0x39355e ? this[_0x28578f(0x101)][_0x28578f(0xff)] = _0x39355e[0x0] : this[_0x28578f(0x101)][_0x28578f(0xff)] = {}, this[_0x28578f(0xfe)]['onSelect'](_0x39355e);
    }
}
;