/** @odoo-module **/
const a0_0x1728da = a0_0x2ddf;
(function (_0x557221, _0x386c82) {
    const _0xbca532 = a0_0x2ddf, _0xdaeb3 = _0x557221();
    while (!![]) {
        try {
            const _0x47fd9e = -parseInt(_0xbca532(0x12c)) / 0x1 + -parseInt(_0xbca532(0x13f)) / 0x2 * (-parseInt(_0xbca532(0x13a)) / 0x3) + parseInt(_0xbca532(0x129)) / 0x4 * (parseInt(_0xbca532(0x12f)) / 0x5) + parseInt(_0xbca532(0x134)) / 0x6 + -parseInt(_0xbca532(0x13e)) / 0x7 + parseInt(_0xbca532(0x12e)) / 0x8 + -parseInt(_0xbca532(0x127)) / 0x9;
            if (_0x47fd9e === _0x386c82)
                break;
            else
                _0xdaeb3['push'](_0xdaeb3['shift']());
        } catch (_0x251a4d) {
            _0xdaeb3['push'](_0xdaeb3['shift']());
        }
    }
}(a0_0xbb84, 0x88f5a));
import {
    Component,
    useState
} from '@odoo/owl';
import { registry } from '@web/core/registry';
import { standardFieldProps } from '@web/views/fields/standard_field_props';
import { RemoteBlock } from './remote_block';
import {
    useService,
    useOwnedDialogs
} from '@web/core/utils/hooks';
import { _t } from '@web/core/l10n/translation';
import { evaluateExpr } from '@web/core/py_js/py';
function a0_0xbb84() {
    const _0x5f0ec9 = [
        '215824KjvHXY',
        '34225USbTSW',
        'data',
        'onClearResource',
        'dialogService',
        'record',
        '2062068NahWrX',
        'template',
        'state',
        'placeholder',
        'props',
        'category',
        '15bWvYyD',
        'update',
        'readonly',
        'addDialog',
        '1392839BxgNIk',
        '443214KoqwkM',
        '11154087WTJUPD',
        'setup',
        '424oDFVyF',
        'displayName',
        'name',
        '204955CGVwHH',
        'hasSelectedResource'
    ];
    a0_0xbb84 = function () {
        return _0x5f0ec9;
    };
    return a0_0xbb84();
}
export class RemoteBlockField extends Component {
    static [a0_0x1728da(0x135)] = 'ylhc_dashboard.RemoteBlockField';
    static [a0_0x1728da(0x138)] = {
        ...standardFieldProps,
        'placeholder': {
            'type': String,
            'optional': !![]
        },
        'readonly': {
            'type': Boolean,
            'optional': !![]
        }
    };
    [a0_0x1728da(0x128)]() {
        const _0x50a93e = a0_0x1728da;
        this[_0x50a93e(0x132)] = useService('dialog'), this['orm'] = useService('orm'), this[_0x50a93e(0x136)] = useState({
            'selectedResource': null,
            'loading': ![]
        }), this[_0x50a93e(0x13d)] = useOwnedDialogs();
    }
    ['onFieldClick']() {
        const _0x1449c0 = a0_0x1728da;
        if (this['props'][_0x1449c0(0x13c)])
            return;
        this[_0x1449c0(0x13d)](RemoteBlock, {
            'onSelect': _0x3c0e47 => {
                const _0x577333 = _0x1449c0;
                this[_0x577333(0x138)][_0x577333(0x133)][_0x577333(0x13b)]({ [this['props'][_0x577333(0x12b)]]: JSON['stringify'](_0x3c0e47) });
            }
        });
    }
    [a0_0x1728da(0x131)]() {
        const _0x27e89d = a0_0x1728da;
        if (this[_0x27e89d(0x138)][_0x27e89d(0x13c)])
            return;
        this[_0x27e89d(0x138)][_0x27e89d(0x133)]['update']({ [this[_0x27e89d(0x138)][_0x27e89d(0x12b)]]: ![] });
    }
    get [a0_0x1728da(0x12a)]() {
        const _0xd48799 = a0_0x1728da;
        let _0x38342e = this[_0xd48799(0x138)][_0xd48799(0x133)][_0xd48799(0x130)][this[_0xd48799(0x138)][_0xd48799(0x12b)]];
        if (_0x38342e) {
            let _0x2dc8cf = evaluateExpr(_0x38342e);
            return _0x2dc8cf[_0xd48799(0x12b)];
        }
        return this[_0xd48799(0x138)][_0xd48799(0x137)] || _t('Select a remote block...');
    }
    get [a0_0x1728da(0x12d)]() {
        const _0x674477 = a0_0x1728da;
        return this['props'][_0x674477(0x133)][_0x674477(0x130)][this[_0x674477(0x138)][_0x674477(0x12b)]] != null && this[_0x674477(0x138)][_0x674477(0x133)]['data'][this[_0x674477(0x138)][_0x674477(0x12b)]] != ![];
    }
}
function a0_0x2ddf(_0x13a490, _0x3c7393) {
    const _0xbb8478 = a0_0xbb84();
    return a0_0x2ddf = function (_0x2ddf2f, _0x2a8b6f) {
        _0x2ddf2f = _0x2ddf2f - 0x127;
        let _0x117ded = _0xbb8478[_0x2ddf2f];
        return _0x117ded;
    }, a0_0x2ddf(_0x13a490, _0x3c7393);
}
export const remoteBlockField = {
    'component': RemoteBlockField,
    'displayName': _t('Remote Block'),
    'supportedTypes': ['char'],
    'isEmpty': () => ![]
};
registry[a0_0x1728da(0x139)]('fields')['add']('remote_block_field', remoteBlockField);