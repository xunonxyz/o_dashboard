const a0_0xb17ce = a0_0x23b9;
(function (_0x2a2b6a, _0x3c860f) {
    const _0xcc8e88 = a0_0x23b9, _0x104656 = _0x2a2b6a();
    while (!![]) {
        try {
            const _0x1651f2 = -parseInt(_0xcc8e88(0x1f1)) / 0x1 + parseInt(_0xcc8e88(0x1e7)) / 0x2 + parseInt(_0xcc8e88(0x1eb)) / 0x3 + parseInt(_0xcc8e88(0x1f8)) / 0x4 * (-parseInt(_0xcc8e88(0x1e8)) / 0x5) + -parseInt(_0xcc8e88(0x1f7)) / 0x6 + -parseInt(_0xcc8e88(0x1f4)) / 0x7 + parseInt(_0xcc8e88(0x1ec)) / 0x8 * (parseInt(_0xcc8e88(0x1ef)) / 0x9);
            if (_0x1651f2 === _0x3c860f)
                break;
            else
                _0x104656['push'](_0x104656['shift']());
        } catch (_0x5d9d5d) {
            _0x104656['push'](_0x104656['shift']());
        }
    }
}(a0_0x2d9a, 0x18dee));
import { useService } from '@web/core/utils/hooks';
import {
    Component,
    useRef
} from '@odoo/owl';
import { _t } from '@web/core/l10n/translation';
function a0_0x2d9a() {
    const _0x239ac1 = [
        'record',
        '314624VvbOhT',
        '535MHBdYg',
        'setup',
        'add',
        '327090vELstf',
        '224lNAbXz',
        'any_config_id',
        'orm',
        '139572OWqnet',
        'rootRef',
        '62872iRlFGE',
        'context',
        'datas',
        '1329748FZWvjw',
        'data',
        'name',
        '1161594RUDPzV',
        '5692XeJumz',
        'props'
    ];
    a0_0x2d9a = function () {
        return _0x239ac1;
    };
    return a0_0x2d9a();
}
import { SimpleTable } from '@ylhc_components/simple_table/simple_table';
import { standardViewProps } from '@web/views/standard_view_props';
import { standardFieldProps } from '@web/views/fields/standard_field_props';
import { registry } from '@web/core/registry';
export class GridComponent extends Component {
    static ['template'] = 'ylhc_dashboard.GridWidget';
    static [a0_0xb17ce(0x1e5)] = {
        ...standardFieldProps,
        '*': !![]
    };
    static ['components'] = { 'SimpleTable': SimpleTable };
    ['setup']() {
        const _0xe46427 = a0_0xb17ce;
        super[_0xe46427(0x1e9)](), this[_0xe46427(0x1ee)] = useService('orm'), this[_0xe46427(0x1f0)] = useRef('root'), this[_0xe46427(0x1e6)] = this['props'][_0xe46427(0x1e6)];
        let _0x19b016 = this[_0xe46427(0x1e6)][_0xe46427(0x1f2)], _0x3fe372 = _0x19b016[_0xe46427(0x1ed)];
        this['any_config_id'] = _0x3fe372;
    }
    get [a0_0xb17ce(0x1f3)]() {
        const _0x39e94f = a0_0xb17ce;
        let _0xdad462 = this[_0x39e94f(0x1e6)][_0x39e94f(0x1f5)][this[_0x39e94f(0x1e5)][_0x39e94f(0x1f6)]];
        return _0xdad462 ? JSON['parse'](_0xdad462) : [];
    }
}
function a0_0x23b9(_0x262686, _0x6b3ae) {
    const _0x2d9ac5 = a0_0x2d9a();
    return a0_0x23b9 = function (_0x23b931, _0x3f1ce0) {
        _0x23b931 = _0x23b931 - 0x1e5;
        let _0x2eae50 = _0x2d9ac5[_0x23b931];
        return _0x2eae50;
    }, a0_0x23b9(_0x262686, _0x6b3ae);
}
;
export const gridComponent = {
    'component': GridComponent,
    'displayName': _t('Grid Component'),
    'supportedTypes': [
        'char',
        'text'
    ]
};
registry['category']('fields')[a0_0xb17ce(0x1ea)]('grid_widget', gridComponent);