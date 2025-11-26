(function (_0x533e3f, _0x459e52) {
    const _0x2213a5 = a0_0xfb9b, _0x3a089d = _0x533e3f();
    while (!![]) {
        try {
            const _0x38e452 = parseInt(_0x2213a5(0x1d7)) / 0x1 + -parseInt(_0x2213a5(0x1df)) / 0x2 + -parseInt(_0x2213a5(0x1d1)) / 0x3 + parseInt(_0x2213a5(0x1cf)) / 0x4 + parseInt(_0x2213a5(0x1d8)) / 0x5 + parseInt(_0x2213a5(0x1dc)) / 0x6 + -parseInt(_0x2213a5(0x1d5)) / 0x7;
            if (_0x38e452 === _0x459e52)
                break;
            else
                _0x3a089d['push'](_0x3a089d['shift']());
        } catch (_0x87fed0) {
            _0x3a089d['push'](_0x3a089d['shift']());
        }
    }
}(a0_0x37d5, 0xea81c));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { _t } from '@web/core/l10n/translation';
function a0_0xfb9b(_0x572225, _0x4dde88) {
    const _0x37d5fd = a0_0x37d5();
    return a0_0xfb9b = function (_0xfb9b60, _0x4012d6) {
        _0xfb9b60 = _0xfb9b60 - 0x1ce;
        let _0x2559b2 = _0x37d5fd[_0xfb9b60];
        return _0x2559b2;
    }, a0_0xfb9b(_0x572225, _0x4dde88);
}
import { mountComponent } from '@web/env';
import { YlhcX2manyWrapper } from '@ylhc_dashboard_base/many2x_wrapper/ylhc_many2x_wrapper';
function a0_0x37d5() {
    const _0x28acdf = [
        '1312782YqGFzy',
        'addAttributes',
        'getAttributes',
        'contains',
        'model',
        'get',
        'many2one_field',
        'onChange',
        'getConfig',
        '6640688KYNiBr',
        'get_env',
        '3768171bQSJGz',
        'services',
        'destroy',
        'requestAnimationFrame',
        '881125FHHbZS',
        'nextTick',
        '265780KpYMHS',
        '3800455RjTUMQ',
        'orm',
        'read',
        'body',
        '1876920pHhNbD',
        'addType',
        'TraitManager'
    ];
    a0_0x37d5 = function () {
        return _0x28acdf;
    };
    return a0_0x37d5();
}
let factory = (_0x4b7506, _0x5f4985 = {}) => {
    const _0x56171b = a0_0xfb9b;
    _0x4b7506[_0x56171b(0x1de)][_0x56171b(0x1dd)]('many2one_trait', {
        'createInput'({
            trait: _0x45bfcc,
            component: _0x443b42
        }) {
            const _0x382db2 = _0x56171b;
            let _0x16d3eb = document['createElement']('div'), _0x1dd975 = this[_0x382db2(0x1e3)]['get']('name');
            const _0xc8f1ce = _0x443b42[_0x382db2(0x1e1)]()[_0x1dd975];
            this[_0x382db2(0x1e5)] && (this['many2one_field'][_0x382db2(0x1d3)](), this[_0x382db2(0x1e5)] = null);
            let _0xfe1039 = _0x443b42[_0x382db2(0x1d0)]();
            return this[_0x382db2(0x1d6)]()['then'](async () => {
                const _0x4ce75 = _0x382db2;
                if (!elInput || !document[_0x4ce75(0x1db)][_0x4ce75(0x1e2)](elInput))
                    return;
                this[_0x4ce75(0x1e5)] = await mountComponent(YlhcX2manyWrapper, elInput, {
                    'env': _0xfe1039,
                    'translateFn': _t,
                    'translatableAttributes': ['data-tooltip'],
                    'props': {
                        'resModel': _0x45bfcc[_0x4ce75(0x1e4)]('res_model'),
                        'context': _0x45bfcc[_0x4ce75(0x1e4)]('context') || {},
                        'value': { 'display_name': _0xc8f1ce },
                        'isToMany': ![],
                        'domain': _0x45bfcc[_0x4ce75(0x1e4)]('domain') || [],
                        'onSelect': async _0x5a9055 => {
                            const _0x2f5ffd = _0x4ce75;
                            if (_0x5a9055 && _0x5a9055['length'] > 0x0) {
                                _0x5a9055 = _0x5a9055[0x0];
                                let _0x4824a4 = _0x5a9055['id'], _0x3af0b6 = _0xfe1039[_0x2f5ffd(0x1d2)][_0x2f5ffd(0x1d9)], _0x3b439f = await _0x3af0b6[_0x2f5ffd(0x1da)](_0x45bfcc[_0x2f5ffd(0x1e4)]('res_model'), [_0x4824a4], ['model']);
                                _0x443b42[_0x2f5ffd(0x1e0)]({ [_0x1dd975]: _0x3b439f[0x0][_0x2f5ffd(0x1e3)] });
                            } else
                                _0x443b42['removeAttributes']([_0x1dd975]);
                            this[_0x2f5ffd(0x1e6)](_0x5a9055);
                        }
                    }
                });
            }), _0x16d3eb;
        },
        'get_dashboard': function () {
            const _0x340060 = _0x56171b;
            let _0x29cc6a = this['em'], _0x30384e = _0x29cc6a[_0x340060(0x1ce)](), _0xeeaecd = _0x30384e['dashboard'];
            return _0xeeaecd;
        },
        'removed'() {
            const _0x53fa7e = _0x56171b;
            this['many2one_field'] && (this[_0x53fa7e(0x1e5)][_0x53fa7e(0x1d3)](), this[_0x53fa7e(0x1e5)] = null);
        },
        async 'nextTick'() {
            const _0x4911ab = _0x56171b;
            await new Promise(_0x2061d0 => window[_0x4911ab(0x1d4)](_0x2061d0)), await new Promise(_0x471ed4 => setTimeout(_0x471ed4));
        }
    });
};
BlockRegistry['add']('many2one_trait', factory);