const a0_0x7c4435 = a0_0x36ff;
function a0_0x572a() {
    const _0x4f6739 = [
        '93965ZRhTCo',
        '861oqVHmX',
        '332oUwgfq',
        '3371774KOOsCn',
        '8bWapOh',
        '90FzqMAG',
        'supportedOptions',
        'maxLines',
        '2SsuSQN',
        'props',
        'prototype',
        '7372810BrTGMc',
        '102983qUxYpZ',
        '4481271tAxCti',
        '48TqDJMh',
        '2571349TwWMpJ'
    ];
    a0_0x572a = function () {
        return _0x4f6739;
    };
    return a0_0x572a();
}
(function (_0xc2bd33, _0x195b57) {
    const _0x3de022 = a0_0x36ff, _0x1f81a1 = _0xc2bd33();
    while (!![]) {
        try {
            const _0x1340ac = -parseInt(_0x3de022(0x1df)) / 0x1 * (parseInt(_0x3de022(0x1db)) / 0x2) + parseInt(_0x3de022(0x1d4)) / 0x3 * (-parseInt(_0x3de022(0x1d5)) / 0x4) + parseInt(_0x3de022(0x1d3)) / 0x5 * (parseInt(_0x3de022(0x1d8)) / 0x6) + parseInt(_0x3de022(0x1d6)) / 0x7 * (-parseInt(_0x3de022(0x1d7)) / 0x8) + parseInt(_0x3de022(0x1e0)) / 0x9 + -parseInt(_0x3de022(0x1de)) / 0xa + parseInt(_0x3de022(0x1d2)) / 0xb * (parseInt(_0x3de022(0x1d1)) / 0xc);
            if (_0x1340ac === _0x195b57)
                break;
            else
                _0x1f81a1['push'](_0x1f81a1['shift']());
        } catch (_0x48449a) {
            _0x1f81a1['push'](_0x1f81a1['shift']());
        }
    }
}(a0_0x572a, 0x5a1bb));
function a0_0x36ff(_0x40595c, _0x2ba1b9) {
    const _0x572ae6 = a0_0x572a();
    return a0_0x36ff = function (_0x36ffc9, _0x3d202a) {
        _0x36ffc9 = _0x36ffc9 - 0x1d1;
        let _0x39fcdd = _0x572ae6[_0x36ffc9];
        return _0x39fcdd;
    }, a0_0x36ff(_0x40595c, _0x2ba1b9);
}
import { patch } from '@web/core/utils/patch';
import {
    AceField,
    aceField
} from '@web/views/fields/ace/ace_field';
patch(AceField[a0_0x7c4435(0x1dd)], {
    get 'maxLines'() {
        return this['props']['maxLines'] || 0x50;
    }
}), patch(AceField, {
    'props': {
        ...AceField[a0_0x7c4435(0x1dc)],
        'maxLines': {
            'type': Number,
            'optional': !![]
        }
    },
    'defaultProps': {
        ...AceField['defaultProps'],
        'maxLines': 0x50
    }
}), AceField['template'] = 'ylhc_dashboard.AceField';
const originalExtractProps = aceField['extractProps'];
patch(aceField, {
    'supportedOptions': [
        ...aceField[a0_0x7c4435(0x1d9)],
        {
            'label': 'Max Lines',
            'name': 'maxLines',
            'type': 'integer'
        }
    ],
    'extractProps': ({options: _0x29c830}) => {
        const _0x57675 = a0_0x7c4435, _0x4f8d49 = originalExtractProps({ 'options': _0x29c830 });
        return {
            ..._0x4f8d49,
            'maxLines': _0x29c830[_0x57675(0x1da)]
        };
    }
});