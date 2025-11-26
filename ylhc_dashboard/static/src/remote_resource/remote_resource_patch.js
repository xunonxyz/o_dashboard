const a0_0x56f609 = a0_0x3276;
(function (_0x49fcfc, _0x446ffe) {
    const _0x2d7634 = a0_0x3276, _0x4670ab = _0x49fcfc();
    while (!![]) {
        try {
            const _0xe9a8e7 = -parseInt(_0x2d7634(0x12f)) / 0x1 + parseInt(_0x2d7634(0x145)) / 0x2 + parseInt(_0x2d7634(0x146)) / 0x3 * (parseInt(_0x2d7634(0x152)) / 0x4) + parseInt(_0x2d7634(0x13b)) / 0x5 + parseInt(_0x2d7634(0x134)) / 0x6 + parseInt(_0x2d7634(0x135)) / 0x7 + parseInt(_0x2d7634(0x148)) / 0x8 * (-parseInt(_0x2d7634(0x157)) / 0x9);
            if (_0xe9a8e7 === _0x446ffe)
                break;
            else
                _0x4670ab['push'](_0x4670ab['shift']());
        } catch (_0x5551b4) {
            _0x4670ab['push'](_0x4670ab['shift']());
        }
    }
}(a0_0x2491, 0x867aa));
import { patch } from '@web/core/utils/patch';
import { YlhcResources } from '@ylhc_resource_base/components/resources/ylhc_resources';
patch(YlhcResources[a0_0x56f609(0x151)], {
    async 'loadItems'() {
        const _0x106d2e = a0_0x56f609;
        if (!this[_0x106d2e(0x149)][_0x106d2e(0x14e)])
            return super[_0x106d2e(0x143)]();
        if (this[_0x106d2e(0x139)][_0x106d2e(0x154)] || !this['state']['hasMore'])
            return;
        this[_0x106d2e(0x139)][_0x106d2e(0x154)] = !![];
        try {
            let _0x57f483 = [];
            this[_0x106d2e(0x149)][_0x106d2e(0x13f)] && _0x57f483[_0x106d2e(0x14c)]([
                'resource_type',
                '=',
                this[_0x106d2e(0x149)][_0x106d2e(0x13f)]
            ]);
            this[_0x106d2e(0x139)]['selectedCategoryIds'][_0x106d2e(0x13d)] && _0x57f483[_0x106d2e(0x14c)]([
                'category_ids',
                'in',
                this[_0x106d2e(0x139)][_0x106d2e(0x153)]
            ]);
            if (this[_0x106d2e(0x139)][_0x106d2e(0x15b)] && this[_0x106d2e(0x139)][_0x106d2e(0x15b)][_0x106d2e(0x131)]()) {
                const _0x2607ce = this[_0x106d2e(0x139)][_0x106d2e(0x15b)][_0x106d2e(0x131)]();
                _0x57f483[_0x106d2e(0x14c)]([
                    '|',
                    [
                        'name',
                        'ilike',
                        _0x2607ce
                    ],
                    [
                        'description',
                        'ilike',
                        _0x2607ce
                    ]
                ]);
            }
            let _0x22ab81 = [
                'name',
                'description',
                'category_ids',
                'create_date',
                'write_date',
                'preview_url'
            ];
            this[_0x106d2e(0x149)][_0x106d2e(0x12e)] && this['props'][_0x106d2e(0x12e)][_0x106d2e(0x13d)] > 0x0 && _0x22ab81['push'](...this[_0x106d2e(0x149)][_0x106d2e(0x12e)]);
            const _0x18d050 = this['props']['remoteMethod'], _0x15c4d6 = await this[_0x106d2e(0x133)][_0x106d2e(0x14d)]('ylhc.remote.resource', _0x18d050, [{
                        'domain': _0x57f483,
                        'fields': _0x22ab81,
                        'offset': (this[_0x106d2e(0x139)][_0x106d2e(0x140)] - 0x1) * this['props'][_0x106d2e(0x150)],
                        'limit': this[_0x106d2e(0x149)][_0x106d2e(0x150)],
                        'order': 'id asc'
                    }]);
            let _0x12a6bb = _0x15c4d6[_0x106d2e(0x130)], _0x5b4386 = _0x15c4d6[_0x106d2e(0x13a)];
            this[_0x106d2e(0x139)][_0x106d2e(0x142)] = _0x5b4386;
            const _0x415db2 = _0x12a6bb[_0x106d2e(0x155)];
            this[_0x106d2e(0x139)][_0x106d2e(0x13c)] = _0x12a6bb[_0x106d2e(0x141)], this[_0x106d2e(0x139)][_0x106d2e(0x12d)] = _0x12a6bb[_0x106d2e(0x156)];
            const _0x2661c3 = _0x415db2['map'](_0x444948 => ({
                'id': _0x444948['id'],
                'url': _0x444948[_0x106d2e(0x138)],
                'name': _0x444948[_0x106d2e(0x136)],
                'description': _0x444948[_0x106d2e(0x14f)],
                'category_ids': _0x444948[_0x106d2e(0x132)] ? _0x444948[_0x106d2e(0x132)] : ![],
                'category_names': _0x444948[_0x106d2e(0x158)] || [],
                'createDate': _0x444948[_0x106d2e(0x13e)],
                'updateDate': _0x444948[_0x106d2e(0x15a)],
                'js_content': _0x444948[_0x106d2e(0x144)]
            }));
            requestAnimationFrame(() => {
                const _0x55166c = _0x106d2e;
                this[_0x55166c(0x139)]['items'][_0x55166c(0x14c)](..._0x2661c3), this[_0x55166c(0x139)][_0x55166c(0x140)] += 0x1, Promise[_0x55166c(0x14a)]()[_0x55166c(0x137)](() => {
                    const _0x5e5bb6 = _0x55166c;
                    this[_0x5e5bb6(0x14b)](), this[_0x5e5bb6(0x147)]();
                });
            });
        } catch (_0x17ee01) {
            console[_0x106d2e(0x159)]('Failed to load items:', _0x17ee01);
        } finally {
            this[_0x106d2e(0x139)][_0x106d2e(0x154)] = ![];
        }
    }
}), YlhcResources[a0_0x56f609(0x149)] = {
    ...YlhcResources[a0_0x56f609(0x149)],
    'remoteMethod': {
        'type': String,
        'optional': !![]
    },
    'resourceType': {
        'type': String,
        'optional': !![]
    },
    '*': !![]
};
function a0_0x3276(_0x5d77b0, _0x33c172) {
    const _0x2491ea = a0_0x2491();
    return a0_0x3276 = function (_0x327663, _0x18b56a) {
        _0x327663 = _0x327663 - 0x12d;
        let _0x388579 = _0x2491ea[_0x327663];
        return _0x388579;
    }, a0_0x3276(_0x5d77b0, _0x33c172);
}
function a0_0x2491() {
    const _0x568808 = [
        'js_content',
        '2026640EGTypQ',
        '14523zTuvgn',
        '_observeLoadingTrigger',
        '18582568vSusYl',
        'props',
        'resolve',
        'updateGridLayout',
        'push',
        'call',
        'remoteMethod',
        'description',
        'pageSize',
        'prototype',
        '844WdUKkZ',
        'selectedCategoryIds',
        'loading',
        'records',
        'has_more',
        '9dZpYoV',
        'category_names',
        'error',
        'write_date',
        'searchValue',
        'hasMore',
        'extraFields',
        '88832MVgIMc',
        'datas',
        'trim',
        'category_ids',
        'orm',
        '1321350mvfzdC',
        '4299239XdSCZL',
        'name',
        'then',
        'preview_url',
        'state',
        'server_url',
        '466530LROZoX',
        'totalItems',
        'length',
        'create_date',
        'resourceType',
        'page',
        'total_count',
        'serverUrl',
        'loadItems'
    ];
    a0_0x2491 = function () {
        return _0x568808;
    };
    return a0_0x2491();
}