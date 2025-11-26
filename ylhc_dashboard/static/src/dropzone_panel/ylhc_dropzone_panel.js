const a0_0x55370b = a0_0x14ac;
(function (_0x15d675, _0x5b0b78) {
    const _0x4f99c4 = a0_0x14ac, _0x5cb82a = _0x15d675();
    while (!![]) {
        try {
            const _0x392d98 = parseInt(_0x4f99c4(0x79)) / 0x1 * (parseInt(_0x4f99c4(0x9e)) / 0x2) + -parseInt(_0x4f99c4(0x95)) / 0x3 * (-parseInt(_0x4f99c4(0xa7)) / 0x4) + -parseInt(_0x4f99c4(0x9b)) / 0x5 * (-parseInt(_0x4f99c4(0x98)) / 0x6) + -parseInt(_0x4f99c4(0x8e)) / 0x7 + -parseInt(_0x4f99c4(0x96)) / 0x8 * (parseInt(_0x4f99c4(0x7e)) / 0x9) + -parseInt(_0x4f99c4(0xad)) / 0xa * (parseInt(_0x4f99c4(0x9c)) / 0xb) + parseInt(_0x4f99c4(0x8a)) / 0xc;
            if (_0x392d98 === _0x5b0b78)
                break;
            else
                _0x5cb82a['push'](_0x5cb82a['shift']());
        } catch (_0x4f64f4) {
            _0x5cb82a['push'](_0x5cb82a['shift']());
        }
    }
}(a0_0x2f7e, 0x9b63b));
import {
    Component,
    onWillStart,
    useRef,
    useState,
    onMounted,
    onWillUnmount
} from '@odoo/owl';
import { _t } from '@web/core/l10n/translation';
import { useService } from '@web/core/utils/hooks';
function a0_0x14ac(_0x3b2cd9, _0x30bf41) {
    const _0x2f7ec9 = a0_0x2f7e();
    return a0_0x14ac = function (_0x14acf9, _0x1fe41b) {
        _0x14acf9 = _0x14acf9 - 0x79;
        let _0x1ec304 = _0x2f7ec9[_0x14acf9];
        return _0x1ec304;
    }, a0_0x14ac(_0x3b2cd9, _0x30bf41);
}
import { registry } from '@web/core/registry';
import { useCustomDropzone } from '@web/core/dropzone/dropzone_hook';
import { AssetsDropzone } from './ylhc_dropzone';
export class AssetsDropzonePanel extends Component {
    static [a0_0x55370b(0x82)] = 'ylhc_dashboard.assets_dropzone_panel';
    [a0_0x55370b(0x7b)]() {
        const _0x3387b0 = a0_0x55370b;
        super[_0x3387b0(0x7b)](), this['notification'] = useService('notification'), this['orm'] = useService('orm'), this[_0x3387b0(0x7f)] = useRef('dropzone'), this[_0x3387b0(0x84)] = useRef('fileInput'), this['rootRef'] = useRef('root'), this[_0x3387b0(0x8f)] = useState({ 'assets': [] }), this[_0x3387b0(0xae)] = 'ylhc_dashboard.assets', onWillStart(async () => {
            const _0x434341 = _0x3387b0;
            let _0x10bc06 = this['resModel'];
            this[_0x434341(0x8f)][_0x434341(0xa2)] = await this[_0x434341(0x93)][_0x434341(0x92)](_0x10bc06, 'get_last_upload_assets', [0xa], {});
        }), useCustomDropzone(this[_0x3387b0(0x7f)], AssetsDropzone, {
            'onDrop': async _0x13986a => {
                const _0x4ef081 = _0x3387b0, {files: _0x5a5605} = _0x13986a['dataTransfer'];
                _0x5a5605[_0x4ef081(0x85)] === 0x0 ? this[_0x4ef081(0xa1)][_0x4ef081(0xa5)](_t('Please upload an image file to import.'), { 'type': 'danger' }) : await this[_0x4ef081(0x8d)](_0x5a5605);
            }
        }), onMounted(() => {
            const _0x2e1fd9 = _0x3387b0;
            this[_0x2e1fd9(0xa6)] = this[_0x2e1fd9(0xa6)][_0x2e1fd9(0xa4)](this), document[_0x2e1fd9(0x80)]('paste', this['handlePaste']);
        }), onWillUnmount(() => {
            const _0x38cca0 = _0x3387b0;
            document[_0x38cca0(0x89)]('paste', this['handlePaste']);
        });
    }
    async [a0_0x55370b(0x8d)](_0x51a17e) {
        const _0x4d4f8e = a0_0x55370b;
        try {
            const _0x1a9367 = [];
            for (let _0x4df56d = 0x0; _0x4df56d < _0x51a17e[_0x4d4f8e(0x85)]; _0x4df56d++) {
                const _0x269763 = _0x51a17e[_0x4df56d];
                _0x269763[_0x4d4f8e(0xac)][_0x4d4f8e(0xab)]('image/') && _0x1a9367[_0x4d4f8e(0x7d)](_0x269763);
            }
            if (_0x1a9367[_0x4d4f8e(0x85)] === 0x0) {
                this['notification']['add'](_t('Please select image files (jpg, png, gif, webp formats)'), { 'type': 'warning' });
                return;
            }
            _0x1a9367[_0x4d4f8e(0x85)] < _0x51a17e[_0x4d4f8e(0x85)] && this[_0x4d4f8e(0xa1)][_0x4d4f8e(0xa5)](_t('Filtered out %s non-image files, only uploading images', _0x51a17e['length'] - _0x1a9367[_0x4d4f8e(0x85)]), { 'type': 'info' });
            const _0x47f2fa = _0x1a9367['map'](async _0x13f303 => {
                const _0x5764ac = _0x4d4f8e, _0x59a266 = await this['_readFileAsBase64'](_0x13f303);
                return this[_0x5764ac(0x93)][_0x5764ac(0x92)](this[_0x5764ac(0xae)], 'create_tmp_assets', [
                    _0x13f303[_0x5764ac(0xaa)][_0x5764ac(0x94)]('.')[0x0],
                    _0x59a266
                ]);
            });
            await Promise[_0x4d4f8e(0x7a)](_0x47f2fa), this[_0x4d4f8e(0xa1)][_0x4d4f8e(0xa5)](_t('Successfully uploaded %s images', _0x1a9367[_0x4d4f8e(0x85)]), { 'type': 'success' }), this[_0x4d4f8e(0x8f)][_0x4d4f8e(0xa2)] = await this['orm'][_0x4d4f8e(0x92)](this[_0x4d4f8e(0xae)], 'get_last_upload_assets', [0xa], {});
        } catch (_0x13eb55) {
            this[_0x4d4f8e(0xa1)][_0x4d4f8e(0xa5)](_t('Upload failed: %s', _0x13eb55[_0x4d4f8e(0x8b)]), { 'type': 'danger' });
        }
    }
    [a0_0x55370b(0x8c)](_0x2a608c) {
        return new Promise((_0x57b77a, _0x81a05b) => {
            const _0x274403 = a0_0x14ac, _0xa4f1df = new FileReader();
            _0xa4f1df[_0x274403(0x83)] = () => {
                const _0x58f405 = _0x274403, _0x24c0e1 = _0xa4f1df[_0x58f405(0xa8)][_0x58f405(0x94)](',')[0x1];
                _0x57b77a(_0x24c0e1);
            }, _0xa4f1df[_0x274403(0x9d)] = _0x81a05b, _0xa4f1df[_0x274403(0x88)](_0x2a608c);
        });
    }
    [a0_0x55370b(0x87)](_0x4ed608) {
        const _0xb9134e = a0_0x55370b;
        this[_0xb9134e(0x97)][_0xb9134e(0xa9)]([_0x4ed608['id']]);
    }
    [a0_0x55370b(0x86)]() {
        const _0x25298e = a0_0x55370b;
        this[_0x25298e(0x84)]['el'][_0x25298e(0x9a)]();
    }
    ['onFileInputChange'](_0x407455) {
        const _0x1054a7 = a0_0x55370b, _0x29787a = _0x407455[_0x1054a7(0x81)]['files'];
        _0x29787a['length'] > 0x0 && (this[_0x1054a7(0x8d)](_0x29787a), _0x407455[_0x1054a7(0x81)][_0x1054a7(0xa3)] = '');
    }
    ['handlePaste'](_0x5ed96a) {
        const _0x4936d8 = a0_0x55370b, _0x1f4ae5 = _0x5ed96a[_0x4936d8(0xa0)] || window['clipboardData'];
        if (!_0x1f4ae5)
            return;
        const _0x35f40f = _0x1f4ae5['items'], _0x337add = [];
        for (let _0x59c285 = 0x0; _0x59c285 < _0x35f40f['length']; _0x59c285++) {
            const _0x4dd830 = _0x35f40f[_0x59c285];
            if (_0x4dd830[_0x4936d8(0xac)]['startsWith']('image/')) {
                const _0x2cc9fe = _0x4dd830[_0x4936d8(0x90)]();
                _0x2cc9fe && _0x337add[_0x4936d8(0x7d)](_0x2cc9fe);
            }
        }
        _0x337add['length'] > 0x0 && (_0x5ed96a[_0x4936d8(0x7c)](), this[_0x4936d8(0x8d)](_0x337add), this[_0x4936d8(0xa1)][_0x4936d8(0xa5)](_t('Pasted %s image(s) from clipboard', _0x337add[_0x4936d8(0x85)]), { 'type': 'info' }));
    }
    async [a0_0x55370b(0x99)](_0x5e95b9) {
        const _0x301671 = a0_0x55370b;
        try {
            await this[_0x301671(0x93)][_0x301671(0x9f)](this[_0x301671(0xae)], [_0x5e95b9['id']]), this[_0x301671(0x8f)][_0x301671(0xa2)] = this[_0x301671(0x8f)]['assets'][_0x301671(0x91)](_0x1eb216 => _0x1eb216['id'] !== _0x5e95b9['id']), this['notification'][_0x301671(0xa5)](_t('Asset deleted successfully'), { 'type': 'success' });
        } catch (_0x291137) {
            this[_0x301671(0xa1)][_0x301671(0xa5)](_t('Failed to delete asset: %s', _0x291137[_0x301671(0x8b)]), { 'type': 'danger' });
        }
    }
}
registry['category']('layout')[a0_0x55370b(0xa5)]('assets_dropzone_panel', AssetsDropzonePanel);
function a0_0x2f7e() {
    const _0x487098 = [
        '22640rzbHiu',
        '21659nQnmvh',
        'onerror',
        '2482QZBocX',
        'unlink',
        'clipboardData',
        'notification',
        'assets',
        'value',
        'bind',
        'add',
        'handlePaste',
        '368dqabHr',
        'result',
        'selectRecord',
        'name',
        'startsWith',
        'type',
        '5880dJNaOq',
        'resModel',
        '614JVYDza',
        'all',
        'setup',
        'preventDefault',
        'push',
        '1458IKQQpm',
        'dropzoneRef',
        'addEventListener',
        'target',
        'template',
        'onload',
        'fileInputRef',
        'length',
        'onDropzoneClick',
        'onResourceClick',
        'readAsDataURL',
        'removeEventListener',
        '7045848AxQHIR',
        'message',
        '_readFileAsBase64',
        'onFilesUploaded',
        '2402169aFpMdH',
        'state',
        'getAsFile',
        'filter',
        'call',
        'orm',
        'split',
        '39918eRSFmq',
        '46568PcHVlc',
        'env',
        '672MjWoUY',
        'onDeleteAsset',
        'click'
    ];
    a0_0x2f7e = function () {
        return _0x487098;
    };
    return a0_0x2f7e();
}