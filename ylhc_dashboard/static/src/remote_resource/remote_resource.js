/** @odoo-module **/
const a0_0x858ad0 = a0_0x5476;
(function (_0x593b13, _0x39449d) {
    const _0x124625 = a0_0x5476, _0x4f84b3 = _0x593b13();
    while (!![]) {
        try {
            const _0x505ba8 = -parseInt(_0x124625(0x137)) / 0x1 * (-parseInt(_0x124625(0x12a)) / 0x2) + parseInt(_0x124625(0x126)) / 0x3 * (parseInt(_0x124625(0x138)) / 0x4) + -parseInt(_0x124625(0x130)) / 0x5 + -parseInt(_0x124625(0x122)) / 0x6 * (-parseInt(_0x124625(0x12c)) / 0x7) + parseInt(_0x124625(0x12f)) / 0x8 * (-parseInt(_0x124625(0x125)) / 0x9) + parseInt(_0x124625(0x12e)) / 0xa * (parseInt(_0x124625(0x12d)) / 0xb) + -parseInt(_0x124625(0x12b)) / 0xc * (parseInt(_0x124625(0x128)) / 0xd);
            if (_0x505ba8 === _0x39449d)
                break;
            else
                _0x4f84b3['push'](_0x4f84b3['shift']());
        } catch (_0x548464) {
            _0x4f84b3['push'](_0x4f84b3['shift']());
        }
    }
}(a0_0x3846, 0xbede2));
import {
    Component,
    useState
} from '@odoo/owl';
import { useService } from '@web/core/utils/hooks';
import { registry } from '@web/core/registry';
function a0_0x3846() {
    const _0x6c1bf7 = [
        '3372YidSue',
        '36AqyMlq',
        '788431RtckDh',
        '4718714dqvDHi',
        '10yBeoba',
        '739336bspnnF',
        '3215405HvkRTa',
        'state',
        'template',
        'add',
        'toggleSidebar',
        'categoryFilterProps',
        'onCategoryChange',
        '461KHSFZa',
        '1492500oYxwVB',
        'onSelect',
        'value',
        'category',
        'selectedCategoryIds',
        'env',
        '6OLHUHu',
        'onSearchChange',
        'close',
        '18hfscLk',
        '9kaPSBv',
        'sidebarCollapsed',
        '3590249ODLzMh',
        'props'
    ];
    a0_0x3846 = function () {
        return _0x6c1bf7;
    };
    return a0_0x3846();
}
import { CategoryFilter } from '@ylhc_resource_base/components/category_filter/category_filter';
import { YlhcResources } from '@ylhc_resource_base/components/resources/ylhc_resources';
function a0_0x5476(_0x3b86ea, _0x402106) {
    const _0x3846e9 = a0_0x3846();
    return a0_0x5476 = function (_0x547695, _0x2d2c7c) {
        _0x547695 = _0x547695 - 0x11e;
        let _0x34a63c = _0x3846e9[_0x547695];
        return _0x34a63c;
    }, a0_0x5476(_0x3b86ea, _0x402106);
}
import { Dialog } from '@web/core/dialog/dialog';
import { _t } from '@web/core/l10n/translation';
export class RemoteResource extends Component {
    ['setup']() {
        const _0x4b7e60 = a0_0x5476;
        this['orm'] = useService('orm'), this['resourceProps'] = {
            'remoteMethod': 'get_remote_templates',
            'resourceType': 'dashboard',
            'extraFields': ['js_content']
        }, this[_0x4b7e60(0x135)] = {
            'remoteMethod': 'get_remote_categories',
            'resourceType': 'dashboard'
        };
        const _0x4238f1 = this[_0x4b7e60(0x121)]['isSmall'];
        this['state'] = useState({
            'selectedCategoryIds': [],
            'loading': !![],
            'sidebarCollapsed': _0x4238f1
        });
    }
    [a0_0x858ad0(0x136)](_0x37d8bc) {
        const _0x3abf71 = a0_0x858ad0;
        this[_0x3abf71(0x131)][_0x3abf71(0x120)] = _0x37d8bc;
    }
    [a0_0x858ad0(0x123)](_0x5aca1b) {
        const _0x679141 = a0_0x858ad0;
        this['state']['searchValue'] = _0x5aca1b['target'][_0x679141(0x11e)];
    }
    ['onItemClick'](_0x2ce313) {
        const _0xa78e24 = a0_0x858ad0;
        this[_0xa78e24(0x129)][_0xa78e24(0x139)] && (this[_0xa78e24(0x129)][_0xa78e24(0x139)](_0x2ce313), this['props'][_0xa78e24(0x124)]());
    }
    [a0_0x858ad0(0x134)]() {
        const _0x2a5aac = a0_0x858ad0;
        this[_0x2a5aac(0x131)]['sidebarCollapsed'] = !this[_0x2a5aac(0x131)][_0x2a5aac(0x127)];
    }
}
;
RemoteResource[a0_0x858ad0(0x132)] = 'ylhc_dashboard.remote_resource', RemoteResource['components'] = {
    'CategoryFilter': CategoryFilter,
    'YlhcResources': YlhcResources,
    'Dialog': Dialog
}, RemoteResource[a0_0x858ad0(0x129)] = {
    'title': _t('Select Remote Template'),
    'onSelect': {
        'type': Function,
        'optional': !![]
    }
}, registry['category']('actions')[a0_0x858ad0(0x133)]('ylhc_dashboard.remote_resource', RemoteResource), registry[a0_0x858ad0(0x11f)]('actions')[a0_0x858ad0(0x133)]('ylhc_dashboard.remote_template', RemoteResource);