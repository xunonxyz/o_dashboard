const a0_0x2b6814 = a0_0x407b;
(function (_0x5244ca, _0x59537d) {
    const _0x32346e = a0_0x407b, _0x552d1c = _0x5244ca();
    while (!![]) {
        try {
            const _0x1fde4f = parseInt(_0x32346e(0x78)) / 0x1 + -parseInt(_0x32346e(0x73)) / 0x2 + parseInt(_0x32346e(0x88)) / 0x3 + -parseInt(_0x32346e(0x81)) / 0x4 + parseInt(_0x32346e(0x79)) / 0x5 + -parseInt(_0x32346e(0x7f)) / 0x6 * (-parseInt(_0x32346e(0x85)) / 0x7) + parseInt(_0x32346e(0x86)) / 0x8 * (-parseInt(_0x32346e(0x83)) / 0x9);
            if (_0x1fde4f === _0x59537d)
                break;
            else
                _0x552d1c['push'](_0x552d1c['shift']());
        } catch (_0xab4d0d) {
            _0x552d1c['push'](_0x552d1c['shift']());
        }
    }
}(a0_0x8d7c, 0x6fb26));
function a0_0x8d7c() {
    const _0x1b2d5a = [
        'actionService',
        'actionId',
        '1283728rdCjMI',
        'groupBy',
        'domain',
        'context',
        'views',
        '344049wZrFAo',
        '4205220dQjPvz',
        'isValid',
        'viewProps',
        'props',
        'res_model',
        'formViewId',
        '3031152iboEdD',
        'allowSelectors',
        '2516044umcZwX',
        'cache',
        '27EmxMvy',
        'action',
        '7bBLLpi',
        '1819096uBVMxo',
        'selectRecord',
        '2160783rZFyNG',
        'group_by',
        'viewMode',
        'setup',
        'find',
        'components',
        'viewId'
    ];
    a0_0x8d7c = function () {
        return _0x1b2d5a;
    };
    return a0_0x8d7c();
}
import { useService } from '@web/core/utils/hooks';
import { View } from '@web/views/view';
import { makeContext } from '@web/core/context';
import { _t } from '@web/core/l10n/translation';
function a0_0x407b(_0x498f07, _0x12ccdc) {
    const _0x8d7c75 = a0_0x8d7c();
    return a0_0x407b = function (_0x407b51, _0x33b1db) {
        _0x407b51 = _0x407b51 - 0x72;
        let _0x49f05d = _0x8d7c75[_0x407b51];
        return _0x49f05d;
    }, a0_0x407b(_0x498f07, _0x12ccdc);
}
const {Component, onWillStart} = owl;
export class SubAction extends Component {
    [a0_0x2b6814(0x8b)]() {
        const _0x3ae7ea = a0_0x2b6814, _0x582fd0 = useService('rpc'), _0x3f0b14 = useService('user');
        this[_0x3ae7ea(0x8f)] = useService('action');
        const _0x3beeac = this[_0x3ae7ea(0x7c)][_0x3ae7ea(0x84)];
        this[_0x3ae7ea(0x7e)] = ![], this[_0x3ae7ea(0x7a)] = !![], onWillStart(async () => {
            const _0x23cf90 = _0x3ae7ea;
            let _0x5c1525 = SubAction[_0x23cf90(0x82)][_0x3beeac[_0x23cf90(0x72)]];
            !_0x5c1525 && (_0x5c1525 = await _0x582fd0('/web/action/load', { 'action_id': _0x3beeac[_0x23cf90(0x72)] }), SubAction[_0x23cf90(0x82)][_0x3beeac['actionId']] = _0x5c1525);
            if (!_0x5c1525) {
                this[_0x23cf90(0x7a)] = ![];
                return;
            }
            const _0x211461 = _0x3beeac[_0x23cf90(0x8a)] || _0x5c1525[_0x23cf90(0x77)][0x0][0x1], _0x466dc0 = _0x5c1525[_0x23cf90(0x77)][_0x23cf90(0x8c)](_0x8137ab => _0x8137ab[0x1] === 'form');
            _0x466dc0 && (this[_0x23cf90(0x7e)] = _0x466dc0[0x0]);
            this[_0x23cf90(0x7b)] = {
                'resModel': _0x5c1525[_0x23cf90(0x7d)],
                'type': _0x211461,
                'display': { 'controlPanel': ![] },
                'selectRecord': _0x51ab9e => this[_0x23cf90(0x87)](_0x5c1525[_0x23cf90(0x7d)], _0x51ab9e)
            };
            const _0x5b64f4 = _0x5c1525[_0x23cf90(0x77)]['find'](_0x52eb30 => _0x52eb30[0x1] === _0x211461);
            _0x5b64f4 && (this[_0x23cf90(0x7b)][_0x23cf90(0x8e)] = _0x5b64f4[0x0]);
            if (_0x3beeac['context']) {
                this[_0x23cf90(0x7b)][_0x23cf90(0x76)] = makeContext([
                    _0x3beeac['context'],
                    { 'lang': _0x3f0b14['context']['lang'] }
                ]);
                if ('group_by' in this['viewProps'][_0x23cf90(0x76)]) {
                    const _0x2ab3ae = this[_0x23cf90(0x7b)][_0x23cf90(0x76)][_0x23cf90(0x89)];
                    this['viewProps'][_0x23cf90(0x74)] = typeof _0x2ab3ae === 'string' ? [_0x2ab3ae] : _0x2ab3ae;
                }
            }
            _0x3beeac[_0x23cf90(0x75)] && (this[_0x23cf90(0x7b)][_0x23cf90(0x75)] = _0x3beeac['domain']), _0x211461 === 'list' && (this[_0x23cf90(0x7b)][_0x23cf90(0x80)] = ![]);
        });
    }
    [a0_0x2b6814(0x87)](_0xe7a2a5, _0x5c75a9) {
        const _0x164b2e = a0_0x2b6814;
        this['actionService']['doAction']({
            'type': 'ir.actions.act_window',
            'res_model': _0xe7a2a5,
            'views': [[
                    this[_0x164b2e(0x7e)],
                    'form'
                ]],
            'res_id': _0x5c75a9
        });
    }
}
;
SubAction['template'] = 'ylhc_dashboard.sub_action', SubAction[a0_0x2b6814(0x8d)] = { 'View': View }, SubAction['cache'] = {};