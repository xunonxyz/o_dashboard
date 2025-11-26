const a0_0xe6da37 = a0_0x10b3;
function a0_0x344c() {
    const _0x5cdfa9 = [
        'map',
        'resourceType',
        '722491QCaUyr',
        'props',
        '7243054YbTFJq',
        'loading',
        '125CinHMG',
        '178542QNFdEp',
        'loadCategories',
        '14798eMGLFI',
        'prototype',
        '7783533PsBdmA',
        'error',
        '4258988axmWsC',
        'remoteMethod',
        'state',
        'datas',
        'resource_count',
        '217776tpUWeh',
        '18XbkXcT'
    ];
    a0_0x344c = function () {
        return _0x5cdfa9;
    };
    return a0_0x344c();
}
(function (_0x43886f, _0x500732) {
    const _0x3c5681 = a0_0x10b3, _0x116567 = _0x43886f();
    while (!![]) {
        try {
            const _0x3b10c3 = parseInt(_0x3c5681(0xb8)) / 0x1 + -parseInt(_0x3c5681(0xab)) / 0x2 * (-parseInt(_0x3c5681(0xb5)) / 0x3) + parseInt(_0x3c5681(0xaf)) / 0x4 + -parseInt(_0x3c5681(0xbc)) / 0x5 * (-parseInt(_0x3c5681(0xbd)) / 0x6) + -parseInt(_0x3c5681(0xba)) / 0x7 + -parseInt(_0x3c5681(0xb4)) / 0x8 + -parseInt(_0x3c5681(0xad)) / 0x9;
            if (_0x3b10c3 === _0x500732)
                break;
            else
                _0x116567['push'](_0x116567['shift']());
        } catch (_0x131f63) {
            _0x116567['push'](_0x116567['shift']());
        }
    }
}(a0_0x344c, 0x9e648));
import { patch } from '@web/core/utils/patch';
function a0_0x10b3(_0x3eb715, _0x1c2dff) {
    const _0x344ccb = a0_0x344c();
    return a0_0x10b3 = function (_0x10b371, _0x9be7a0) {
        _0x10b371 = _0x10b371 - 0xab;
        let _0x4159e0 = _0x344ccb[_0x10b371];
        return _0x4159e0;
    }, a0_0x10b3(_0x3eb715, _0x1c2dff);
}
import { CategoryFilter } from '@ylhc_resource_base/components/category_filter/category_filter';
patch(CategoryFilter[a0_0xe6da37(0xac)], {
    async 'loadCategories'() {
        const _0x769527 = a0_0xe6da37;
        if (!this['props'][_0x769527(0xb0)])
            return super[_0x769527(0xbe)]();
        try {
            let _0xc8ed9a = [[
                    'resource_type',
                    'in',
                    [
                        this['props'][_0x769527(0xb7)],
                        ![]
                    ]
                ]];
            const _0x42ee4b = await this['orm']['call']('ylhc.remote.resource', this[_0x769527(0xb9)]['remoteMethod'], [{ 'domain': _0xc8ed9a }]);
            let _0x4fb98f = _0x42ee4b[_0x769527(0xb2)];
            this[_0x769527(0xb1)]['categories'] = _0x4fb98f[_0x769527(0xb6)](_0x139938 => ({
                'id': _0x139938['id'],
                'name': _0x139938['name'],
                'count': _0x139938[_0x769527(0xb3)],
                'active': ![]
            }));
        } catch (_0x4939c9) {
            console[_0x769527(0xae)]('Failed to load categories:', _0x4939c9);
        } finally {
            this[_0x769527(0xb1)][_0x769527(0xbb)] = ![];
        }
    }
}), CategoryFilter[a0_0xe6da37(0xb9)] = {
    ...CategoryFilter['props'],
    'remoteMethod': {
        'type': String,
        'optional': !![]
    },
    'resourceType': {
        'type': String,
        'optional': !![]
    }
};