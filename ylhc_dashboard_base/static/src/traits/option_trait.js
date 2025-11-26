(function (_0x45a5e2, _0x210ea9) {
    const _0x4ddb75 = a0_0x3225, _0x3a1c9b = _0x45a5e2();
    while (!![]) {
        try {
            const _0x3a5bf4 = parseInt(_0x4ddb75(0x1d2)) / 0x1 * (parseInt(_0x4ddb75(0x1cb)) / 0x2) + -parseInt(_0x4ddb75(0x1c9)) / 0x3 + parseInt(_0x4ddb75(0x1cd)) / 0x4 * (parseInt(_0x4ddb75(0x1ca)) / 0x5) + -parseInt(_0x4ddb75(0x1b9)) / 0x6 + -parseInt(_0x4ddb75(0x1be)) / 0x7 * (-parseInt(_0x4ddb75(0x1c8)) / 0x8) + parseInt(_0x4ddb75(0x1d1)) / 0x9 * (parseInt(_0x4ddb75(0x1c4)) / 0xa) + -parseInt(_0x4ddb75(0x1c6)) / 0xb;
            if (_0x3a5bf4 === _0x210ea9)
                break;
            else
                _0x3a1c9b['push'](_0x3a1c9b['shift']());
        } catch (_0x1ff8b6) {
            _0x3a1c9b['push'](_0x3a1c9b['shift']());
        }
    }
}(a0_0x1a5a, 0xc4028));
import { mountComponent } from '@web/env';
import { YlhcSubForm } from '@ylhc_sub_form/ylhc_sub_form';
function a0_0x3225(_0x237e86, _0x13217e) {
    const _0x1a5a8b = a0_0x1a5a();
    return a0_0x3225 = function (_0x32258e, _0x21cee0) {
        _0x32258e = _0x32258e - 0x1b7;
        let _0x2b6e89 = _0x1a5a8b[_0x32258e];
        return _0x2b6e89;
    }, a0_0x3225(_0x237e86, _0x13217e);
}
import { _t } from '@web/core/l10n/translation';
import { waitForElement } from '@ylhc_dashboard_base/utils/ylhc_util';
export const OptionTrait = (_0x5b2510, _0x5ae02f = {}) => {
    const _0x57b976 = a0_0x3225;
    _0x5b2510[_0x57b976(0x1ba)][_0x57b976(0x1b8)]('option_trait', {
        'noLabel': !![],
        'createInput'({
            trait: _0x5b8065,
            component: _0xe939eb
        }) {
            const _0x6c3ede = _0x57b976;
            let _0x22c2ca = document[_0x6c3ede(0x1d7)]('div');
            _0x22c2ca['classList'][_0x6c3ede(0x1cc)]('form_trait');
            let _0x518433 = _0x5b8065['get']('model'), _0x36ad5d = _0xe939eb[_0x6c3ede(0x1bf)]('config'), _0x1a61cc, _0xe079f7, _0xe834e5 = new Promise((_0x4f76be, _0x5d4004) => {
                    _0x1a61cc = _0x4f76be, _0xe079f7 = _0x5d4004;
                });
            if (!_0x36ad5d) {
                let _0x4d6c58 = _0xe939eb[_0x6c3ede(0x1bd)] || [];
                _0x4d6c58[_0x6c3ede(0x1c0)](_0x20494f => {
                    _0x1a61cc(_0x20494f);
                }), _0xe939eb['set']('wait_configs', _0x4d6c58);
            } else
                _0x1a61cc(_0x36ad5d);
            return _0xe834e5['then'](_0x511cb8 => {
                const _0x56276e = _0x6c3ede;
                let _0x263a2d = _0x511cb8[_0x56276e(0x1d3)]();
                _0x263a2d = parseInt(_0x263a2d);
                let _0x3ce012 = _0xe939eb['get']('attributes')[_0x56276e(0x1cf)];
                _0x3ce012 && (_0x3ce012 = parseInt(_0x3ce012));
                let _0xcf4d12 = undefined;
                if (_0x518433 === 'ylhc_dashboard.config') {
                    _0xcf4d12 = _0x3ce012;
                    if (!_0xcf4d12)
                        return;
                } else {
                    let _0x369608 = _0xe939eb['get']('attributes')['form_trait_id'];
                    _0x369608 && (_0xcf4d12 = parseInt(_0x369608));
                }
                this['$subFrom'] && (this[_0x56276e(0x1d8)][_0x56276e(0x1d0)](), this[_0x56276e(0x1d8)] = null);
                let _0x126ac3 = _0xe939eb[_0x56276e(0x1bb)]() || {}, _0xd4ba06 = _0xe939eb[_0x56276e(0x1d5)](), _0x22946f = _0xe939eb[_0x56276e(0x1da)](), _0x4d6b06 = _0x5b8065[_0x56276e(0x1bf)]('model');
                waitForElement(_0x22c2ca)['then'](async () => {
                    const _0x25c3aa = _0x56276e;
                    this[_0x25c3aa(0x1d8)] = await mountComponent(YlhcSubForm, _0x22c2ca, {
                        'env': _0xe939eb[_0x25c3aa(0x1da)](),
                        'translateFn': _t,
                        'translatableAttributes': ['data-tooltip'],
                        'props': {
                            'resModel': _0x4d6b06,
                            'resId': _0xcf4d12,
                            'mode': 'edit',
                            'context': Object[_0x25c3aa(0x1c7)]({}, _0x5b8065[_0x25c3aa(0x1bf)]('context') || {}, {
                                'form_view_ref': _0x5b8065[_0x25c3aa(0x1bf)]('form_view_ref'),
                                'default_config_id': _0x3ce012,
                                'default_any_config_id': _0x3ce012,
                                'chart_options': _0x126ac3,
                                'default_dashboard_id': _0xd4ba06
                            }),
                            'onRecordChanged': async _0x3c7ea2 => {
                                setTimeout(async () => {
                                    const _0x1ae672 = a0_0x3225;
                                    await _0x3c7ea2[_0x1ae672(0x1d9)]({ 'reload': ![] });
                                    let _0x2822aa = _0x3c7ea2['_values'], _0x573264 = _0x2822aa['id'];
                                    _0x518433 != 'ylhc_dashboard.config' && (_0x573264 && _0xe939eb['addAttributes']({ 'form_trait_id': _0x573264 }));
                                    let _0x255627 = _0x22946f[_0x1ae672(0x1b7)], _0x3f8e30 = _0x255627['orm'], [_0x3c4a12] = await _0x3f8e30[_0x1ae672(0x1d4)](_0x4d6b06, [_0x573264]);
                                    this['onChange']({ 'data': _0x3c4a12 });
                                }, 0x0);
                            }
                        }
                    });
                })[_0x56276e(0x1c1)](_0x23044a => {
                    console['error']('Failed to mount component:', _0x23044a);
                });
            }), _0x22c2ca;
        },
        'onChange'(_0x5b49bd) {
            const _0x390b92 = _0x57b976;
            this[_0x390b92(0x1bc)][_0x390b92(0x1c2)]('value', _0x5b49bd[_0x390b92(0x1c5)]), this[_0x390b92(0x1d6)]({
                ...this[_0x390b92(0x1ce)](),
                'event': _0x5b49bd
            });
        },
        async 'nextTick'() {
            await new Promise(_0x2c08b3 => window['requestAnimationFrame'](_0x2c08b3)), await new Promise(_0x126166 => setTimeout(_0x126166));
        },
        'removeView'() {
            const _0x1862d2 = _0x57b976;
            this[_0x1862d2(0x1c3)]();
        },
        'remove'() {
            const _0x4d454c = _0x57b976;
            this[_0x4d454c(0x1d8)] && this[_0x4d454c(0x1d8)][_0x4d454c(0x1d0)]();
        }
    });
};
function a0_0x1a5a() {
    const _0x27015e = [
        '20940128CbXuPR',
        'assign',
        '240OjLuti',
        '5682nDuvmF',
        '5EVSpxs',
        '2OLNqFG',
        'add',
        '6292396xswdeJ',
        'getClbOpts',
        'config_id',
        'destroy',
        '18JLxmvv',
        '1023926bVHiKZ',
        'get_config_id',
        'read',
        'get_dashboard_id',
        'onEvent',
        'createElement',
        '$subFrom',
        'save',
        'get_env',
        'services',
        'addType',
        '8058150ojFfPD',
        'TraitManager',
        'get_chart_option',
        'model',
        'wait_configs',
        '183400QondeQ',
        'get',
        'push',
        'catch',
        'set',
        'remove',
        '3341990EoJTuz',
        'data'
    ];
    a0_0x1a5a = function () {
        return _0x27015e;
    };
    return a0_0x1a5a();
}