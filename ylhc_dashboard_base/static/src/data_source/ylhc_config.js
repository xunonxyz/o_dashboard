const a0_0xfe0a18 = a0_0x75bc;
(function (_0x5a31a5, _0x54af6b) {
    const _0x5b5a98 = a0_0x75bc, _0x1c9f9b = _0x5a31a5();
    while (!![]) {
        try {
            const _0x129d06 = parseInt(_0x5b5a98(0x146)) / 0x1 * (-parseInt(_0x5b5a98(0x13f)) / 0x2) + parseInt(_0x5b5a98(0x13a)) / 0x3 + -parseInt(_0x5b5a98(0x14c)) / 0x4 + -parseInt(_0x5b5a98(0x15e)) / 0x5 * (-parseInt(_0x5b5a98(0x16c)) / 0x6) + -parseInt(_0x5b5a98(0x165)) / 0x7 + -parseInt(_0x5b5a98(0x135)) / 0x8 * (parseInt(_0x5b5a98(0x15f)) / 0x9) + parseInt(_0x5b5a98(0x158)) / 0xa;
            if (_0x129d06 === _0x54af6b)
                break;
            else
                _0x1c9f9b['push'](_0x1c9f9b['shift']());
        } catch (_0x544b1f) {
            _0x1c9f9b['push'](_0x1c9f9b['shift']());
        }
    }
}(a0_0x798d, 0x82a5a));
import { DataSource } from '@ylhc_dashboard_base/data_source/ylhc_data_source';
import { evaluateExpr } from '@web/core/py_js/py';
import {
    data_source_manager,
    DataSourceEvents
} from '@ylhc_dashboard_base/data_source/ylhc_data_source_manager';
function a0_0x798d() {
    const _0x2a394f = [
        'drill_up_config',
        'has',
        '276unMNRx',
        'data_source_type_id',
        '_processParamsFormatting',
        'CHANGE',
        'template',
        'data_source_count',
        'get_title',
        '5462jfYwOm',
        'multi_data_source',
        'styles',
        '_on_data_source_change',
        'scripts_params_schema',
        'raw_config',
        '3675448YveiNq',
        'set',
        'first_data_source',
        'forEach',
        '_init_data_sources',
        'off',
        'get_first_data_source',
        'get_config_id',
        'get_template_params_schema',
        'scripts_params',
        'config_id',
        'get_linked_config_ids',
        '17704830XsAaMb',
        'length',
        '_onDataSourceChange',
        'get_data_source_count',
        'template_params_schema',
        'get_template',
        '10WPQBLl',
        '27jdxOVc',
        'index',
        'get_drill_up_config',
        'get_styles_params',
        'get_default_scripts',
        'title',
        '2986809lWTkrF',
        'get_config_name',
        'demo_template',
        'data_sources',
        'update_data_source',
        'push',
        'linked_config_ids',
        '2454756ZFqHAr',
        'get_styles_params_schema',
        'config_name',
        'get',
        'keys',
        'get_demo_template',
        'styles_params_schema',
        'styles_params',
        'has_multi_data_source',
        'get_template_params',
        'upadte_data',
        'get_data_sources',
        'destroy',
        'template_params',
        'get_ref_config_id',
        'update',
        'get_scripts',
        'onDataSourceChange',
        'scripts',
        'get_drill_down_config',
        'data_source_type',
        'onConfigChange',
        '1161192ECzKJn',
        'map',
        'get_data_source_type',
        'drill_down_config',
        'default_scripts',
        '1443441mWSieu',
        'get_data_source',
        'is_drill_down'
    ];
    a0_0x798d = function () {
        return _0x2a394f;
    };
    return a0_0x798d();
}
function a0_0x75bc(_0x9d42d1, _0x2941ce) {
    const _0x798d4b = a0_0x798d();
    return a0_0x75bc = function (_0x75bc8f, _0x24051c) {
        _0x75bc8f = _0x75bc8f - 0x128;
        let _0x5310fc = _0x798d4b[_0x75bc8f];
        return _0x5310fc;
    }, a0_0x75bc(_0x9d42d1, _0x2941ce);
}
export class Config {
    constructor(_0x160d24, _0x40a095) {
        const _0x580e2a = a0_0x75bc;
        this[_0x580e2a(0x134)] = _0x40a095[_0x580e2a(0x134)] || (() => {
        }), this[_0x580e2a(0x130)] = _0x40a095[_0x580e2a(0x130)] || (() => {
        }), this[_0x580e2a(0x14b)] = _0x160d24 || {}, this[_0x580e2a(0x147)] = this['raw_config'][_0x580e2a(0x147)] || undefined, this['_onDataSourceChange'] = this[_0x580e2a(0x149)]['bind'](this);
        try {
            this[_0x580e2a(0x155)] = evaluateExpr(this[_0x580e2a(0x14b)][_0x580e2a(0x155)] || '{}');
        } catch (_0x5bfb45) {
            this[_0x580e2a(0x155)] = {};
        }
        try {
            this[_0x580e2a(0x14a)] = evaluateExpr(this[_0x580e2a(0x14b)]['scripts_params_schema'] || '{}');
        } catch (_0x548dac) {
            this['scripts_params_schema'] = {};
        }
        try {
            this[_0x580e2a(0x12c)] = evaluateExpr(this['raw_config'][_0x580e2a(0x12c)] || '{}');
        } catch (_0x7f3349) {
            this['template_params'] = {};
        }
        try {
            this[_0x580e2a(0x15c)] = evaluateExpr(this[_0x580e2a(0x14b)][_0x580e2a(0x15c)] || '{}');
        } catch (_0x100313) {
            this[_0x580e2a(0x15c)] = {};
        }
        try {
            this[_0x580e2a(0x173)] = evaluateExpr(this[_0x580e2a(0x14b)][_0x580e2a(0x173)] || '{}');
        } catch (_0x5b4081) {
            this[_0x580e2a(0x173)] = {};
        }
        try {
            this[_0x580e2a(0x172)] = evaluateExpr(this[_0x580e2a(0x14b)]['styles_params_schema'] || '{}');
        } catch (_0x4d4916) {
            this[_0x580e2a(0x172)] = {};
        }
        this[_0x580e2a(0x141)](), this['data_sources'] = [], this[_0x580e2a(0x150)](this[_0x580e2a(0x14b)][_0x580e2a(0x168)] || []);
    }
    [a0_0xfe0a18(0x141)]() {
        const _0x2025f9 = a0_0xfe0a18, _0x3e66f0 = (_0x335a49, _0x528517) => {
                const _0x2b2252 = a0_0x75bc;
                if (!_0x335a49 || Object[_0x2b2252(0x170)](_0x528517)[_0x2b2252(0x159)] === 0x0)
                    return _0x335a49;
                return _0x335a49['replace'](/\$\{([^}]+)\}|\{\{([^}]+)\}\}/g, (_0x44fd4c, _0x5297b0, _0x47df34) => {
                    const _0x449e2a = _0x5297b0 || _0x47df34, _0x39f5a0 = _0x528517[_0x449e2a];
                    return _0x39f5a0 !== undefined ? _0x39f5a0 : _0x44fd4c;
                });
            };
        this[_0x2025f9(0x14b)][_0x2025f9(0x148)] = _0x3e66f0(this[_0x2025f9(0x14b)][_0x2025f9(0x148)], this[_0x2025f9(0x173)]), this[_0x2025f9(0x14b)][_0x2025f9(0x143)] = _0x3e66f0(this['raw_config'][_0x2025f9(0x143)], this[_0x2025f9(0x12c)]), this['raw_config'][_0x2025f9(0x167)] = _0x3e66f0(this[_0x2025f9(0x14b)][_0x2025f9(0x167)], this[_0x2025f9(0x12c)]), this[_0x2025f9(0x14b)][_0x2025f9(0x131)] = _0x3e66f0(this[_0x2025f9(0x14b)][_0x2025f9(0x131)], this[_0x2025f9(0x155)]);
    }
    [a0_0xfe0a18(0x150)](_0x8ba43d) {
        const _0x2a6520 = a0_0xfe0a18;
        let _0x323301 = 0x0, _0x36c785 = [];
        _0x8ba43d[_0x2a6520(0x14f)](_0x28b2d6 => {
            const _0x3bd34e = _0x2a6520;
            _0x28b2d6['index'] = _0x323301++, _0x36c785['push'](_0x28b2d6['id']);
            if (_0x28b2d6['id'] && data_source_manager['has'](_0x28b2d6['id'])) {
                let _0x124cc9 = _0x28b2d6['is_ref'];
                if (_0x124cc9) {
                    const _0x353193 = data_source_manager[_0x3bd34e(0x16f)](_0x28b2d6['id']);
                    if (_0x353193) {
                        this[_0x3bd34e(0x168)][_0x3bd34e(0x16a)](_0x353193);
                        return;
                    }
                }
            }
            const _0x44e996 = new DataSource(_0x28b2d6, this);
            this['data_sources'][_0x3bd34e(0x16a)](_0x44e996), _0x28b2d6['id'] && (data_source_manager[_0x3bd34e(0x13e)](_0x28b2d6['id']) ? data_source_manager[_0x3bd34e(0x12e)](_0x28b2d6['id'], _0x44e996) : data_source_manager[_0x3bd34e(0x14d)](_0x28b2d6['id'], _0x44e996));
        }), data_source_manager['on'](DataSourceEvents['CHANGE'], this[_0x2a6520(0x15a)], _0x36c785);
    }
    [a0_0xfe0a18(0x169)](_0x2c502d) {
        const _0x22d587 = a0_0xfe0a18;
        let _0x4c6a1a = 0x0, _0x5b58ab = [];
        _0x2c502d[_0x22d587(0x14f)](_0x434bcc => {
            const _0x487d20 = _0x22d587;
            _0x434bcc[_0x487d20(0x160)] = _0x4c6a1a++, _0x5b58ab['push'](_0x434bcc['id']);
            if (_0x434bcc['id'] && data_source_manager[_0x487d20(0x13e)](_0x434bcc['id'])) {
                const _0x4cd70b = data_source_manager[_0x487d20(0x16f)](_0x434bcc['id']);
                if (_0x4cd70b) {
                    _0x4cd70b[_0x487d20(0x129)](_0x434bcc);
                    let _0x16121f = this['data_sources']['indexOf'](_0x4cd70b);
                    _0x16121f == -0x1 && this[_0x487d20(0x168)][_0x487d20(0x16a)](_0x4cd70b);
                    return;
                }
            }
            const _0x1bfcc0 = new DataSource(_0x434bcc, this);
            this[_0x487d20(0x168)]['push'](_0x1bfcc0), _0x434bcc['id'] && data_source_manager['set'](_0x434bcc['id'], _0x1bfcc0);
        });
    }
    [a0_0xfe0a18(0x149)](_0x2d3ea4, _0x4fbe13, _0x472094) {
        const _0x10efff = a0_0xfe0a18;
        debugger;
        for (let _0x72208 = 0x0; _0x72208 < this[_0x10efff(0x168)]['length']; _0x72208++) {
            if (this['data_sources'][_0x72208]['id'] === _0x2d3ea4) {
                this[_0x10efff(0x168)][_0x72208] = _0x4fbe13;
                this[_0x10efff(0x130)] && this[_0x10efff(0x130)](_0x4fbe13);
                break;
            }
        }
    }
    [a0_0xfe0a18(0x12b)]() {
        const _0x496f29 = a0_0xfe0a18;
        let _0xcbcd62 = this[_0x496f29(0x168)][_0x496f29(0x136)](_0x5b3824 => _0x5b3824['id']);
        data_source_manager[_0x496f29(0x151)](DataSourceEvents[_0x496f29(0x142)], this[_0x496f29(0x15a)], _0xcbcd62);
    }
    ['get_scripts_params']() {
        return this['scripts_params'];
    }
    ['get_scripts_schema']() {
        const _0x8d7a4f = a0_0xfe0a18;
        return this[_0x8d7a4f(0x14a)];
    }
    [a0_0xfe0a18(0x128)]() {
        const _0x4c895d = a0_0xfe0a18;
        return this[_0x4c895d(0x12c)];
    }
    [a0_0xfe0a18(0x154)]() {
        return this['template_params_schema'];
    }
    [a0_0xfe0a18(0x162)]() {
        const _0x17fbfe = a0_0xfe0a18;
        return this[_0x17fbfe(0x173)];
    }
    [a0_0xfe0a18(0x16d)]() {
        return this['styles_params_schema'];
    }
    get [a0_0xfe0a18(0x156)]() {
        const _0x53f87b = a0_0xfe0a18;
        return this[_0x53f87b(0x14b)]['id'];
    }
    [a0_0xfe0a18(0x153)]() {
        const _0x421e44 = a0_0xfe0a18;
        return this[_0x421e44(0x156)];
    }
    [a0_0xfe0a18(0x12d)]() {
        const _0x59aa88 = a0_0xfe0a18;
        return this[_0x59aa88(0x14b)]['ref_config_id'];
    }
    get [a0_0xfe0a18(0x16e)]() {
        const _0xc3d727 = a0_0xfe0a18;
        return this[_0xc3d727(0x14b)][_0xc3d727(0x16e)];
    }
    [a0_0xfe0a18(0x166)]() {
        return this['config_name'];
    }
    get [a0_0xfe0a18(0x164)]() {
        const _0x42d5d8 = a0_0xfe0a18;
        return this[_0x42d5d8(0x14b)][_0x42d5d8(0x16e)];
    }
    [a0_0xfe0a18(0x145)]() {
        const _0x3cd581 = a0_0xfe0a18;
        return this[_0x3cd581(0x164)];
    }
    ['has_data_source']() {
        const _0x4f8f1a = a0_0xfe0a18;
        return this['data_sources'][_0x4f8f1a(0x159)] > 0x0;
    }
    [a0_0xfe0a18(0x12a)]() {
        return this['data_sources'];
    }
    [a0_0xfe0a18(0x13b)](_0xfdd63b = 0x0) {
        const _0x4bb039 = a0_0xfe0a18;
        return _0xfdd63b >= this[_0x4bb039(0x168)][_0x4bb039(0x159)] || _0xfdd63b < 0x0 ? null : this[_0x4bb039(0x168)][_0xfdd63b];
    }
    ['get_first_data_source']() {
        const _0x3667e9 = a0_0xfe0a18;
        return this[_0x3667e9(0x13b)](0x0);
    }
    get [a0_0xfe0a18(0x144)]() {
        const _0x38288d = a0_0xfe0a18;
        return this[_0x38288d(0x168)]['length'];
    }
    [a0_0xfe0a18(0x15b)]() {
        return this['data_source_count'];
    }
    get [a0_0xfe0a18(0x14e)]() {
        const _0x3774e2 = a0_0xfe0a18;
        if (this[_0x3774e2(0x168)][_0x3774e2(0x159)] === 0x0)
            return null;
        return this[_0x3774e2(0x168)][0x0];
    }
    [a0_0xfe0a18(0x152)]() {
        const _0x368ba4 = a0_0xfe0a18;
        return this[_0x368ba4(0x14e)];
    }
    get [a0_0xfe0a18(0x148)]() {
        return this['get_styles']();
    }
    ['get_styles']() {
        const _0x3c4fa5 = a0_0xfe0a18;
        return this[_0x3c4fa5(0x14b)][_0x3c4fa5(0x148)];
    }
    get [a0_0xfe0a18(0x131)]() {
        const _0x148488 = a0_0xfe0a18;
        return this[_0x148488(0x14b)]['scripts'];
    }
    [a0_0xfe0a18(0x12f)]() {
        return this['scripts'];
    }
    get [a0_0xfe0a18(0x139)]() {
        const _0x4746a0 = a0_0xfe0a18;
        return this[_0x4746a0(0x14b)][_0x4746a0(0x139)];
    }
    [a0_0xfe0a18(0x163)]() {
        const _0x223b57 = a0_0xfe0a18;
        return this[_0x223b57(0x139)];
    }
    get [a0_0xfe0a18(0x143)]() {
        const _0x34f61c = a0_0xfe0a18;
        return this['raw_config'][_0x34f61c(0x143)];
    }
    [a0_0xfe0a18(0x15d)]() {
        const _0x1691cf = a0_0xfe0a18;
        return this[_0x1691cf(0x143)];
    }
    get [a0_0xfe0a18(0x167)]() {
        const _0x340c3f = a0_0xfe0a18;
        return this[_0x340c3f(0x14b)][_0x340c3f(0x167)];
    }
    [a0_0xfe0a18(0x171)]() {
        return this['demo_template'];
    }
    get ['has_multi_data_source']() {
        const _0x340bbc = a0_0xfe0a18;
        return this['raw_config'][_0x340bbc(0x147)] === !![];
    }
    ['get_has_multi_data_source']() {
        const _0x54fd62 = a0_0xfe0a18;
        return this[_0x54fd62(0x174)];
    }
    get ['drill_down_config']() {
        const _0x47f927 = a0_0xfe0a18;
        return this['raw_config'][_0x47f927(0x138)];
    }
    [a0_0xfe0a18(0x132)]() {
        const _0x46e35a = a0_0xfe0a18;
        return this[_0x46e35a(0x138)];
    }
    get ['drill_up_config']() {
        const _0x36a9c6 = a0_0xfe0a18;
        return this['raw_config'][_0x36a9c6(0x13d)];
    }
    [a0_0xfe0a18(0x161)]() {
        return this['drill_up_config'];
    }
    get [a0_0xfe0a18(0x13c)]() {
        const _0x3e944b = a0_0xfe0a18;
        return this[_0x3e944b(0x14b)][_0x3e944b(0x138)] !== undefined;
    }
    ['get_is_drill_down']() {
        const _0x3afd9b = a0_0xfe0a18;
        return this[_0x3afd9b(0x13c)];
    }
    get [a0_0xfe0a18(0x16b)]() {
        const _0x4c15f7 = a0_0xfe0a18;
        return this[_0x4c15f7(0x14b)][_0x4c15f7(0x16b)];
    }
    [a0_0xfe0a18(0x157)]() {
        const _0x5b2c4a = a0_0xfe0a18;
        return this[_0x5b2c4a(0x16b)];
    }
    get [a0_0xfe0a18(0x133)]() {
        const _0x34d8b0 = a0_0xfe0a18;
        return this[_0x34d8b0(0x14b)][_0x34d8b0(0x140)];
    }
    [a0_0xfe0a18(0x137)]() {
        return this['data_source_type']();
    }
}