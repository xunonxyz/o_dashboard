const a0_0xbd9967 = a0_0x4264;
(function (_0x3e12f5, _0xca1c9f) {
    const _0x2f6a06 = a0_0x4264, _0x2bf81f = _0x3e12f5();
    while (!![]) {
        try {
            const _0x140177 = parseInt(_0x2f6a06(0x183)) / 0x1 + -parseInt(_0x2f6a06(0x184)) / 0x2 + parseInt(_0x2f6a06(0x188)) / 0x3 + -parseInt(_0x2f6a06(0x195)) / 0x4 + parseInt(_0x2f6a06(0x194)) / 0x5 + parseInt(_0x2f6a06(0x18c)) / 0x6 * (-parseInt(_0x2f6a06(0x193)) / 0x7) + parseInt(_0x2f6a06(0x186)) / 0x8;
            if (_0x140177 === _0xca1c9f)
                break;
            else
                _0x2bf81f['push'](_0x2bf81f['shift']());
        } catch (_0x4f1b56) {
            _0x2bf81f['push'](_0x2bf81f['shift']());
        }
    }
}(a0_0x1f23, 0x735d7));
import { _t } from '@web/core/l10n/translation';
import { registry } from '@web/core/registry';
function a0_0x4264(_0x156a2a, _0x87a42f) {
    const _0x1f23f9 = a0_0x1f23();
    return a0_0x4264 = function (_0x426461, _0x333f6d) {
        _0x426461 = _0x426461 - 0x183;
        let _0x590f22 = _0x1f23f9[_0x426461];
        return _0x590f22;
    }, a0_0x4264(_0x156a2a, _0x87a42f);
}
import {
    many2OneField,
    Many2OneField
} from '@web/views/fields/many2one/many2one_field';
function a0_0x1f23() {
    const _0x21c96c = [
        'extra_fields',
        'options',
        'Many2XAutocompleteProps',
        'add',
        '29834MCPCUQ',
        '4265250GMVcDg',
        '3576164KAzeug',
        'extractProps',
        'viewType',
        '444651jABESV',
        '951398tdMcQU',
        'canOpen',
        '4045248WifKGM',
        'props',
        '845556VYwfHQ',
        'category',
        'extraFields',
        'optionTemplate',
        '342xxKcCP',
        'option_template',
        'split'
    ];
    a0_0x1f23 = function () {
        return _0x21c96c;
    };
    return a0_0x1f23();
}
import { PreviewMany2XAutocomplete } from './preview_auto_complete';
export class Many2OnePreviewField extends Many2OneField {
    static ['components'] = { 'Many2XAutocomplete': PreviewMany2XAutocomplete };
    get [a0_0xbd9967(0x191)]() {
        const _0x187ce5 = a0_0xbd9967;
        return {
            ...super[_0x187ce5(0x191)],
            'extraFields': this[_0x187ce5(0x187)][_0x187ce5(0x18a)],
            'optionTemplate': this[_0x187ce5(0x187)][_0x187ce5(0x18b)]
        };
    }
}
;
Many2OnePreviewField[a0_0xbd9967(0x187)] = {
    ...Many2OneField['props'],
    'extraFields': {
        'type': Array,
        'optional': !![]
    },
    'optionTemplate': {
        'type': String,
        'optional': !![]
    }
};
export const many2OnePreviewField = {
    ...many2OneField,
    'component': Many2OnePreviewField,
    'extractProps'(_0x594ac4) {
        const _0x455f13 = a0_0xbd9967, _0x3b27bf = many2OneField[_0x455f13(0x196)](...arguments);
        _0x3b27bf[_0x455f13(0x185)] = _0x594ac4[_0x455f13(0x197)] === 'form';
        let _0x58ab14 = _0x594ac4['options'][_0x455f13(0x18f)];
        _0x58ab14 && (_0x3b27bf[_0x455f13(0x18a)] = _0x58ab14[_0x455f13(0x18e)](','));
        let _0x258824 = _0x594ac4[_0x455f13(0x190)][_0x455f13(0x18d)];
        return _0x258824 && (_0x3b27bf[_0x455f13(0x18b)] = _0x258824), _0x3b27bf;
    }
};
registry[a0_0xbd9967(0x189)]('fields')[a0_0xbd9967(0x192)]('preview_many2one', many2OnePreviewField);