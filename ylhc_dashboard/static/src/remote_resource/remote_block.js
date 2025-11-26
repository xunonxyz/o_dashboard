/** @odoo-module **/
var a0_0x24828e = a0_0x1740;
(function (_0xeb07e7, _0x5672e6) {
    var _0x1d5df7 = a0_0x1740, _0xe03371 = _0xeb07e7();
    while (!![]) {
        try {
            var _0xc19732 = parseInt(_0x1d5df7(0x85)) / 0x1 + parseInt(_0x1d5df7(0x8b)) / 0x2 * (-parseInt(_0x1d5df7(0x92)) / 0x3) + parseInt(_0x1d5df7(0x90)) / 0x4 + -parseInt(_0x1d5df7(0x93)) / 0x5 * (-parseInt(_0x1d5df7(0x88)) / 0x6) + parseInt(_0x1d5df7(0x8f)) / 0x7 * (parseInt(_0x1d5df7(0x87)) / 0x8) + -parseInt(_0x1d5df7(0x8c)) / 0x9 + parseInt(_0x1d5df7(0x8d)) / 0xa * (parseInt(_0x1d5df7(0x91)) / 0xb);
            if (_0xc19732 === _0x5672e6)
                break;
            else
                _0xe03371['push'](_0xe03371['shift']());
        } catch (_0x1544eb) {
            _0xe03371['push'](_0xe03371['shift']());
        }
    }
}(a0_0x42f0, 0xef6d6));
import { RemoteResource } from './remote_resource';
import { _t } from '@web/core/l10n/translation';
function a0_0x42f0() {
    var _0x577920 = [
        '16NAUCGT',
        '78KWkBmV',
        'setup',
        'props',
        '3165546DlpPgm',
        '17002179WmTKNd',
        '30jQAcKj',
        'resourceProps',
        '598801YOSBIk',
        '7047808CrHSgJ',
        '5140718dzccvb',
        '3AvAlSY',
        '411870HNkHyx',
        '46684eVekRu',
        'categoryFilterProps'
    ];
    a0_0x42f0 = function () {
        return _0x577920;
    };
    return a0_0x42f0();
}
function a0_0x1740(_0x15c730, _0x4f365a) {
    var _0x42f038 = a0_0x42f0();
    return a0_0x1740 = function (_0x1740cc, _0x1a3116) {
        _0x1740cc = _0x1740cc - 0x85;
        var _0x328008 = _0x42f038[_0x1740cc];
        return _0x328008;
    }, a0_0x1740(_0x15c730, _0x4f365a);
}
export class RemoteBlock extends RemoteResource {
    static [a0_0x24828e(0x8a)] = {
        ...RemoteResource['props'],
        'title': {
            'type': String,
            'optional': !![],
            'default': _t('Select a Remote Block')
        },
        '*': !![]
    };
    [a0_0x24828e(0x89)]() {
        var _0x3e95cf = a0_0x24828e;
        super[_0x3e95cf(0x89)](), this[_0x3e95cf(0x8e)] = {
            'remoteMethod': 'get_remote_blocks',
            'resourceType': 'chart',
            'extraFields': ['js_content']
        }, this[_0x3e95cf(0x86)] = {
            'remoteMethod': 'get_remote_categories',
            'resourceType': 'chart'
        };
    }
}