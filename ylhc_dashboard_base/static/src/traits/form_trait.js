function a0_0x5eb9(_0x2391c0, _0x56bb76) {
    const _0x1b677e = a0_0x1b67();
    return a0_0x5eb9 = function (_0x5eb9ae, _0x187f69) {
        _0x5eb9ae = _0x5eb9ae - 0x157;
        let _0x585c82 = _0x1b677e[_0x5eb9ae];
        return _0x585c82;
    }, a0_0x5eb9(_0x2391c0, _0x56bb76);
}
(function (_0xfb54ec, _0x588801) {
    const _0x5be229 = a0_0x5eb9, _0x4a50d0 = _0xfb54ec();
    while (!![]) {
        try {
            const _0x31b588 = -parseInt(_0x5be229(0x176)) / 0x1 * (parseInt(_0x5be229(0x17c)) / 0x2) + parseInt(_0x5be229(0x166)) / 0x3 + parseInt(_0x5be229(0x178)) / 0x4 + parseInt(_0x5be229(0x170)) / 0x5 + -parseInt(_0x5be229(0x174)) / 0x6 * (parseInt(_0x5be229(0x175)) / 0x7) + -parseInt(_0x5be229(0x17d)) / 0x8 + parseInt(_0x5be229(0x179)) / 0x9;
            if (_0x31b588 === _0x588801)
                break;
            else
                _0x4a50d0['push'](_0x4a50d0['shift']());
        } catch (_0x41821f) {
            _0x4a50d0['push'](_0x4a50d0['shift']());
        }
    }
}(a0_0x1b67, 0x28963));
function a0_0x1b67() {
    const _0x1111a5 = [
        '6OALbgZ',
        '1129832uZCRen',
        'onChange',
        'error',
        'get',
        'onEvent',
        'Element\x20not\x20found\x20in\x20document\x20within\x20',
        'data',
        'assign',
        'now',
        'form_trait_id',
        'remove',
        'getClbOpts',
        'set',
        'destroy',
        '$subFrom',
        'catch',
        'push',
        '465360TAJRAe',
        'model',
        'services',
        'get_config_id',
        'get_dashboard_id',
        'addAttributes',
        'contains',
        'then',
        'wait_configs',
        'orm',
        '222565hzndpE',
        'body',
        'get_default_props',
        'createElement',
        '109182nGQSWi',
        '49WEXQYI',
        '77431AEgtFK',
        'requestAnimationFrame',
        '143012bYMpsI',
        '3885822wlYKwV',
        'config_id',
        'add'
    ];
    a0_0x1b67 = function () {
        return _0x1111a5;
    };
    return a0_0x1b67();
}
import { mountComponent } from '@web/env';
import { YlhcSubForm } from '@ylhc_sub_form/ylhc_sub_form';
import { _t } from '@web/core/l10n/translation';
import { waitForElement } from '@ylhc_dashboard_base/utils/ylhc_util';
export const FormTrait = (_0x2d80d7, _0x369dbf = {}) => {
    _0x2d80d7['TraitManager']['addType']('form_trait', {
        'noLabel': !![],
        'createInput'({
            trait: _0x4b2cc9,
            component: _0x4c00d5
        }) {
            const _0x3086ef = a0_0x5eb9;
            let _0x3929c8 = document[_0x3086ef(0x173)]('div');
            _0x3929c8['classList'][_0x3086ef(0x17b)]('form_trait');
            let _0x207174 = _0x4b2cc9['get']('model'), _0x220f4d = _0x4c00d5['get']('config'), _0x2a103f = _0x4c00d5[_0x3086ef(0x158)]('load_config_async'), _0x3b658e, _0x2dae42, _0x178a3a = new Promise((_0x5b50ce, _0x1703b3) => {
                    _0x3b658e = _0x5b50ce, _0x2dae42 = _0x1703b3;
                });
            if (!_0x220f4d && _0x2a103f) {
                let _0x61cbc2 = _0x4c00d5[_0x3086ef(0x16e)] || [];
                _0x61cbc2[_0x3086ef(0x165)](_0x4fda72 => {
                    _0x3b658e(_0x4fda72);
                }), _0x4c00d5['set']('wait_configs', _0x61cbc2);
            } else
                _0x3b658e(_0x220f4d);
            return _0x178a3a[_0x3086ef(0x16d)](_0x4e42ae => {
                const _0x457f82 = _0x3086ef;
                let _0x264781 = _0x4e42ae ? _0x4e42ae[_0x457f82(0x169)]() : _0x4c00d5[_0x457f82(0x158)]('attributes')[_0x457f82(0x17a)];
                _0x264781 = parseInt(_0x264781);
                let _0x20d2ed = _0x4c00d5[_0x457f82(0x158)]('attributes')[_0x457f82(0x17a)];
                _0x20d2ed && (_0x20d2ed = parseInt(_0x20d2ed));
                let _0x594c28 = undefined;
                if (_0x207174 === 'ylhc_dashboard.config') {
                    _0x594c28 = _0x20d2ed;
                    if (!_0x594c28)
                        return _0x3929c8;
                } else {
                    let _0x2e2cd9 = _0x4c00d5['get']('attributes')[_0x457f82(0x15e)];
                    _0x2e2cd9 && (_0x594c28 = parseInt(_0x2e2cd9));
                }
                this[_0x457f82(0x163)] && (this[_0x457f82(0x163)]['destroy'](), this[_0x457f82(0x163)] = null);
                let _0x3a6c83 = _0x4c00d5[_0x457f82(0x172)]() || {}, _0x154a89 = _0x4c00d5[_0x457f82(0x16a)](), _0x2ad1a4 = _0x4c00d5['get_env'](), _0x666d01 = _0x4b2cc9[_0x457f82(0x158)]('model');
                waitForElement(_0x3929c8)[_0x457f82(0x16d)](async () => {
                    const _0x304033 = _0x457f82;
                    this[_0x304033(0x163)] = await mountComponent(YlhcSubForm, _0x3929c8, {
                        'env': _0x4c00d5['get_env'](),
                        'translateFn': _t,
                        'translatableAttributes': ['data-tooltip'],
                        'props': {
                            'resModel': _0x666d01,
                            'resId': _0x594c28,
                            'mode': 'edit',
                            'context': Object[_0x304033(0x15c)]({}, _0x4b2cc9[_0x304033(0x158)]('context') || {}, {
                                'form_view_ref': _0x4b2cc9[_0x304033(0x158)]('form_view_ref'),
                                'default_config_id': _0x20d2ed,
                                'default_any_config_id': _0x20d2ed,
                                'default_dashboard_id': _0x154a89
                            }, _0x3a6c83),
                            'onRecordChanged': async _0x2caac3 => {
                                setTimeout(async () => {
                                    const _0x294969 = a0_0x5eb9;
                                    await _0x2caac3['save']({ 'reload': ![] });
                                    let _0x453982 = _0x2caac3['_values'], _0x58afbe = _0x453982['id'];
                                    _0x207174 != 'ylhc_dashboard.config' && (_0x58afbe && _0x4c00d5[_0x294969(0x16b)]({ 'form_trait_id': _0x58afbe }));
                                    let _0x341af7 = _0x2ad1a4[_0x294969(0x168)], _0x4792b2 = _0x341af7[_0x294969(0x16f)], [_0x4106be] = await _0x4792b2['read'](_0x666d01, [_0x58afbe]);
                                    this[_0x294969(0x17e)]({ 'data': _0x4106be });
                                }, 0x0);
                            }
                        }
                    });
                })[_0x457f82(0x164)](_0x5cd918 => {
                    const _0x28e57b = _0x457f82;
                    console[_0x28e57b(0x157)]('Failed to mount component:', _0x5cd918);
                });
            }), _0x3929c8;
        },
        'waitForElement'(_0x4ddae8, _0x320e92 = 0x1f4, _0x1fa9e0 = 0x64) {
            return new Promise((_0x559d3c, _0x3d23e2) => {
                const _0x36fd27 = Date['now'](), _0x18e365 = () => {
                        const _0x501132 = a0_0x5eb9;
                        if (document[_0x501132(0x171)][_0x501132(0x16c)](_0x4ddae8)) {
                            _0x559d3c(_0x4ddae8);
                            return;
                        }
                        if (Date[_0x501132(0x15d)]() - _0x36fd27 >= _0x320e92) {
                            _0x3d23e2(new Error(_0x501132(0x15a) + _0x320e92 + 'ms'));
                            return;
                        }
                        setTimeout(_0x18e365, _0x1fa9e0);
                    };
                _0x18e365();
            });
        },
        'onChange'(_0xb9699) {
            const _0x3161f3 = a0_0x5eb9;
            this[_0x3161f3(0x167)][_0x3161f3(0x161)]('value', _0xb9699[_0x3161f3(0x15b)]), this[_0x3161f3(0x159)]({
                ...this[_0x3161f3(0x160)](),
                'event': _0xb9699
            });
        },
        async 'nextTick'() {
            const _0x5abc86 = a0_0x5eb9;
            await new Promise(_0x13ac49 => window[_0x5abc86(0x177)](_0x13ac49)), await new Promise(_0x3e0554 => setTimeout(_0x3e0554));
        },
        'removeView'() {
            const _0x4b76a7 = a0_0x5eb9;
            this[_0x4b76a7(0x15f)]();
        },
        'remove'() {
            const _0x4b9779 = a0_0x5eb9;
            this[_0x4b9779(0x163)] && this['$subFrom'][_0x4b9779(0x162)]();
        }
    });
};