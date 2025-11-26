const a0_0x3e2fc1 = a0_0x5245;
(function (_0x368310, _0xc53571) {
    const _0x724ca1 = a0_0x5245, _0x3b0449 = _0x368310();
    while (!![]) {
        try {
            const _0x4af0b5 = parseInt(_0x724ca1(0x138)) / 0x1 + parseInt(_0x724ca1(0x141)) / 0x2 * (parseInt(_0x724ca1(0x13e)) / 0x3) + -parseInt(_0x724ca1(0x139)) / 0x4 * (-parseInt(_0x724ca1(0x13d)) / 0x5) + -parseInt(_0x724ca1(0x137)) / 0x6 + -parseInt(_0x724ca1(0x136)) / 0x7 * (parseInt(_0x724ca1(0x145)) / 0x8) + parseInt(_0x724ca1(0x143)) / 0x9 + -parseInt(_0x724ca1(0x13c)) / 0xa;
            if (_0x4af0b5 === _0xc53571)
                break;
            else
                _0x3b0449['push'](_0x3b0449['shift']());
        } catch (_0x71d9be) {
            _0x3b0449['push'](_0x3b0449['shift']());
        }
    }
}(a0_0x1f8c, 0xdff5e));
function a0_0x5245(_0xfab5b6, _0x386099) {
    const _0x1f8ca3 = a0_0x1f8c();
    return a0_0x5245 = function (_0x524587, _0x3a7112) {
        _0x524587 = _0x524587 - 0x136;
        let _0x19ca15 = _0x1f8ca3[_0x524587];
        return _0x19ca15;
    }, a0_0x5245(_0xfab5b6, _0x386099);
}
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
function a0_0x1f8c() {
    const _0xf5023a = [
        '2uLpGrO',
        'text_svg',
        '5997267HVuoaa',
        'image_svg',
        '8168080pwEgWg',
        '7lwdKZh',
        '2378562lCTnAQ',
        '988905OOPqoF',
        '524axebfl',
        '</div></div>',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>',
        '3149590GymJEa',
        '18065qRwoEO',
        '1563501ZtQYZt',
        'BlockManager',
        'add'
    ];
    a0_0x1f8c = function () {
        return _0xf5023a;
    };
    return a0_0x1f8c();
}
BlockRegistry[a0_0x3e2fc1(0x140)]('ylhc_dashboard.basic_blocks', (_0x3bd990, _0x37208e = {}) => {
    const _0x58f1a9 = a0_0x3e2fc1;
    let _0x246e30 = _0x3bd990[_0x58f1a9(0x13f)];
    const _0x40843a = {
        'label': _t('Basic'),
        'order': 0x1
    };
    let _0x4b43d = (_0x3ef37f, _0x463b95) => {
        return () => {
            const _0x12e560 = a0_0x5245;
            return _0x12e560(0x13b) + _0x463b95 + '</div><div\x20class=\x27anita-block-label\x27>' + _t(_0x3ef37f) + _0x12e560(0x13a);
        };
    };
    _0x246e30[_0x58f1a9(0x140)]('text', {
        'label': _t('Text'),
        'category': _0x40843a,
        'render': _0x4b43d('Text', icons[_0x58f1a9(0x142)]),
        'content': {
            'type': 'text',
            'content': 'Insert your text here',
            'style': { 'padding': '10px' },
            'activeOnRender': 0x1
        }
    }), _0x246e30['add']('image', {
        'label': _t('Image'),
        'category': _0x40843a,
        'render': _0x4b43d('Image', icons[_0x58f1a9(0x144)]),
        'content': {
            'style': { 'color': 'black' },
            'type': 'image',
            'activeOnRender': 0x1
        }
    }), _0x246e30[_0x58f1a9(0x140)]('video', {
        'label': _t('Video'),
        'category': _0x40843a,
        'render': _0x4b43d('Video', icons['video_svg']),
        'content': {
            'type': 'video',
            'src': 'img/video2.webm'
        }
    });
});