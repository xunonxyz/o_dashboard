function a0_0x4b48(_0x21c3b9, _0x535b95) {
    const _0x2e2eb7 = a0_0x2e2e();
    return a0_0x4b48 = function (_0x4b48fa, _0x54e86d) {
        _0x4b48fa = _0x4b48fa - 0x1b1;
        let _0x42616c = _0x2e2eb7[_0x4b48fa];
        return _0x42616c;
    }, a0_0x4b48(_0x21c3b9, _0x535b95);
}
function a0_0x2e2e() {
    const _0x1bf0d2 = [
        '715hAYXXj',
        '261864YHKGgX',
        'optionTemplate',
        'call',
        'context',
        '1767344dXEYSO',
        'resModel',
        'defaultProps',
        'orm',
        '2008UOAbGh',
        'optionsSource',
        'props',
        '2071452OTSVrh',
        'mapRecordToOption',
        'extraFields',
        'getDomain',
        '2476137guhLzg',
        '5536874GURaZA',
        '2587716aMxHGI'
    ];
    a0_0x2e2e = function () {
        return _0x1bf0d2;
    };
    return a0_0x2e2e();
}
const a0_0x1774d5 = a0_0x4b48;
(function (_0x42bd6d, _0x5972c9) {
    const _0x4ba4a7 = a0_0x4b48, _0x42f7c6 = _0x42bd6d();
    while (!![]) {
        try {
            const _0x122c44 = -parseInt(_0x4ba4a7(0x1b7)) / 0x1 + parseInt(_0x4ba4a7(0x1c2)) / 0x2 + parseInt(_0x4ba4a7(0x1b3)) / 0x3 + parseInt(_0x4ba4a7(0x1bf)) / 0x4 * (-parseInt(_0x4ba4a7(0x1b6)) / 0x5) + -parseInt(_0x4ba4a7(0x1b5)) / 0x6 + -parseInt(_0x4ba4a7(0x1b4)) / 0x7 + parseInt(_0x4ba4a7(0x1bb)) / 0x8;
            if (_0x122c44 === _0x5972c9)
                break;
            else
                _0x42f7c6['push'](_0x42f7c6['shift']());
        } catch (_0x415382) {
            _0x42f7c6['push'](_0x42f7c6['shift']());
        }
    }
}(a0_0x2e2e, 0x80719));
import { _t } from '@web/core/l10n/translation';
import { Many2XAutocomplete } from '@web/views/fields/relational_utils';
export class PreviewMany2XAutocomplete extends Many2XAutocomplete {
    [a0_0x1774d5(0x1c3)](_0x11d232) {
        const _0x563922 = a0_0x1774d5;
        let _0x393cff = {
            ...super['mapRecordToOption'](_0x11d232),
            'resModel': this['props'][_0x563922(0x1bc)]
        };
        for (let _0x39a6f5 = 0x0; _0x39a6f5 < this[_0x563922(0x1c1)]['extraFields']['length']; _0x39a6f5++) {
            _0x393cff[this[_0x563922(0x1c1)]['extraFields'][_0x39a6f5]] = _0x11d232[_0x39a6f5 + 0x2];
        }
        return _0x393cff;
    }
    get ['optionsSource']() {
        const _0x40ac56 = a0_0x1774d5;
        return {
            ...super[_0x40ac56(0x1c0)],
            'optionTemplate': this[_0x40ac56(0x1c1)][_0x40ac56(0x1b8)]
        };
    }
    ['search'](_0x1ae8a2) {
        const _0x394817 = a0_0x1774d5;
        return this[_0x394817(0x1be)][_0x394817(0x1b9)](this[_0x394817(0x1c1)]['resModel'], 'name_search_ext', [], {
            'name': _0x1ae8a2,
            'operator': 'ilike',
            'args': this[_0x394817(0x1c1)][_0x394817(0x1b2)](),
            'limit': this[_0x394817(0x1c1)]['searchLimit'] + 0x1,
            'context': this['props'][_0x394817(0x1ba)],
            'extra_fields': this[_0x394817(0x1c1)][_0x394817(0x1b1)] || []
        });
    }
}
;
PreviewMany2XAutocomplete['props'] = {
    ...Many2XAutocomplete['props'],
    'optionTemplate': {
        'type': String,
        'optional': !![]
    },
    'extraFields': {
        'type': Array,
        'optional': !![]
    }
}, PreviewMany2XAutocomplete[a0_0x1774d5(0x1bd)] = {
    ...Many2XAutocomplete[a0_0x1774d5(0x1bd)],
    'extraFields': [],
    'optionTemplate': 'ylhc_dashboard.preview_auto_complete'
};