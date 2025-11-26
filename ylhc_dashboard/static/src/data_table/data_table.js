const a0_0x5c2a61 = a0_0x1953;
(function (_0x237f5f, _0x1c8327) {
    const _0xe74b6 = a0_0x1953, _0x1b8288 = _0x237f5f();
    while (!![]) {
        try {
            const _0x5e34e8 = parseInt(_0xe74b6(0x15f)) / 0x1 + -parseInt(_0xe74b6(0x166)) / 0x2 + -parseInt(_0xe74b6(0x169)) / 0x3 * (-parseInt(_0xe74b6(0x16b)) / 0x4) + parseInt(_0xe74b6(0x168)) / 0x5 + -parseInt(_0xe74b6(0x164)) / 0x6 + -parseInt(_0xe74b6(0x16a)) / 0x7 + -parseInt(_0xe74b6(0x16c)) / 0x8 * (parseInt(_0xe74b6(0x160)) / 0x9);
            if (_0x5e34e8 === _0x1c8327)
                break;
            else
                _0x1b8288['push'](_0x1b8288['shift']());
        } catch (_0x50f66b) {
            _0x1b8288['push'](_0x1b8288['shift']());
        }
    }
}(a0_0x73d3, 0x4eafc));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x1953(_0x5a74f4, _0x17796b) {
    const _0x73d3e2 = a0_0x73d3();
    return a0_0x1953 = function (_0x195392, _0x4a85c9) {
        _0x195392 = _0x195392 - 0x15f;
        let _0x1734d2 = _0x73d3e2[_0x195392];
        return _0x1734d2;
    }, a0_0x1953(_0x5a74f4, _0x17796b);
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
function a0_0x73d3() {
    const _0xde8d86 = [
        '1851izJgKn',
        '1647681CMofto',
        '4084ivzTFG',
        '40rNVOHa',
        'render',
        'contains',
        '299252aGdZfR',
        '1085607xwewAR',
        'renderDefaultTable',
        'BaseView',
        'isComponent',
        '1553232VowSNe',
        'defaults',
        '287740xWVoHi',
        'classList',
        '3171655FrmXnU'
    ];
    a0_0x73d3 = function () {
        return _0xde8d86;
    };
    return a0_0x73d3();
}
import { BlockBase } from '@ylhc_dashboard_base/ylhc_block_base';
import { _t } from '@web/core/l10n/translation';
const BaseView = BlockBase[a0_0x5c2a61(0x162)], BaseModel = BlockBase['BaseModel'];
export function builder(_0x419844, _0x2d4d7f) {
    const _0xeadb88 = a0_0x5c2a61, _0x2c68dd = _0x419844['DomComponents'];
    class _0x9a44ff extends BaseModel {
        get [_0xeadb88(0x165)]() {
            const _0x595a0d = _0xeadb88;
            return {
                ...super[_0x595a0d(0x165)],
                'name': _t('Data Table'),
                'fetch_model_data': !![],
                'result_type': 'standard',
                'classes': [
                    'data_table',
                    'tabulator'
                ],
                'default_template': 'ylhc_dashboard.data_table_template_one',
                'template_category': 'data_table',
                'search_sensitive': !![],
                'droppable': ![]
            };
        }
        static [_0xeadb88(0x163)](_0x4ddf0d) {
            const _0x36b1c2 = _0xeadb88;
            if (_0x4ddf0d && _0x4ddf0d[_0x36b1c2(0x167)] && _0x4ddf0d[_0x36b1c2(0x167)][_0x36b1c2(0x16e)]('data_table'))
                return { 'type': 'data_table' };
        }
    }
    class _0x230913 extends BaseView {
        constructor() {
            super(...arguments);
        }
        [_0xeadb88(0x161)]() {
            const _0x5ad0f3 = [];
        }
        [_0xeadb88(0x16d)]() {
            const _0x164c64 = _0xeadb88;
            return super[_0x164c64(0x16d)](), this;
        }
    }
    _0x2c68dd['addType']('data_table', {
        'model': _0x9a44ff,
        'view': _0x230913
    });
}
BlockRegistry['add']('data_table', builder);