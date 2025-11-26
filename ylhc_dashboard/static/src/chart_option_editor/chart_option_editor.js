function a0_0x26cd() {
    const _0x3c8bdb = [
        'record',
        'add',
        'props',
        'sort',
        'is_option_supported',
        'data',
        'rootRef',
        '17529rQtKuK',
        'toString',
        'hasOwnProperty',
        'template',
        '_renderEdit',
        'is_fuction',
        'isArray',
        'destroy',
        'format',
        'type',
        'keys',
        'category',
        'name',
        '0%,\x20',
        'default',
        '170023hdeyXY',
        'editor',
        'assignObjectOrArraySection',
        'normalize_value',
        '1235664IhxXMH',
        'properties',
        '8hSkHSe',
        'format_schema',
        'convertObjectSchemaToArraySchema',
        'startsWith',
        'stringify',
        '39726udFdWh',
        '1503456gxAwpW',
        'trim',
        '1604LLxtMV',
        '17915oYcFSP',
        'is_color',
        'items',
        'setup',
        '9380748dkdSUF',
        'title',
        'isReadonly',
        'length',
        'originalValue',
        'evalContext',
        'support_options',
        'assignAxisSection',
        'sequence',
        'push'
    ];
    a0_0x26cd = function () {
        return _0x3c8bdb;
    };
    return a0_0x26cd();
}
const a0_0x1ca741 = a0_0x5df9;
(function (_0x5b2c26, _0x107829) {
    const _0x2b984c = a0_0x5df9, _0x2a616c = _0x5b2c26();
    while (!![]) {
        try {
            const _0x59ec7a = parseInt(_0x2b984c(0xf2)) / 0x1 + -parseInt(_0x2b984c(0xea)) / 0x2 + -parseInt(_0x2b984c(0xd7)) / 0x3 + parseInt(_0x2b984c(0xf4)) / 0x4 * (-parseInt(_0x2b984c(0xf5)) / 0x5) + parseInt(_0x2b984c(0xf9)) / 0x6 + -parseInt(_0x2b984c(0xe6)) / 0x7 + parseInt(_0x2b984c(0xec)) / 0x8 * (parseInt(_0x2b984c(0xf1)) / 0x9);
            if (_0x59ec7a === _0x107829)
                break;
            else
                _0x2a616c['push'](_0x2a616c['shift']());
        } catch (_0x1b393a) {
            _0x2a616c['push'](_0x2a616c['shift']());
        }
    }
}(a0_0x26cd, 0xf0dd5));
import { registry } from '@web/core/registry';
import { _t } from '@web/core/l10n/translation';
import {
    loadJS,
    loadCSS
} from '@web/core/assets';
import { color_map } from './chart_option_utils';
import {
    Component,
    xml,
    useEffect,
    useRef,
    onWillStart
} from '@odoo/owl';
function a0_0x5df9(_0x54df52, _0x3c424f) {
    const _0x26cd96 = a0_0x26cd();
    return a0_0x5df9 = function (_0x5df904, _0x15d086) {
        _0x5df904 = _0x5df904 - 0xd7;
        let _0x2a754b = _0x26cd96[_0x5df904];
        return _0x2a754b;
    }, a0_0x5df9(_0x54df52, _0x3c424f);
}
export class JsonEditor extends Component {
    get [a0_0x1ca741(0xfb)]() {
        return !![];
    }
    [a0_0x1ca741(0xed)](_0x33b76b) {
        const _0x228fde = a0_0x1ca741, _0x54bd7e = {
                'title': _t('Title'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'show': {
                        'type': 'boolean',
                        'title': _t('Show'),
                        'default': ![]
                    },
                    'text': {
                        'type': 'string',
                        'title': _t('Text'),
                        'default': 'Chart Title'
                    },
                    'left': {
                        'type': 'string',
                        'title': _t('Left'),
                        'default': 'auto'
                    },
                    'top': {
                        'type': 'string',
                        'title': _t('Top'),
                        'default': 'auto'
                    },
                    'right': {
                        'type': 'string',
                        'title': _t('Right'),
                        'default': 'auto'
                    },
                    'bottom': {
                        'type': 'string',
                        'title': _t('Bottom'),
                        'default': 'auto'
                    },
                    'textStyle': {
                        'type': 'object',
                        'title': _t('Text Style'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'color': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Color'),
                                'default': '#333'
                            },
                            'fontFamily': {
                                'type': 'string',
                                'title': _t('Font Family'),
                                'default': 'sans-serif'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '18'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'bold'
                            }
                        }
                    }
                }
            }, _0x1ffe22 = {
                'title': _t('Tooltip'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'show': {
                        'type': 'boolean',
                        'title': _t('Show'),
                        'default': !![]
                    },
                    'trigger': {
                        'type': 'string',
                        'title': _t('Trigger'),
                        'default': 'axis'
                    },
                    'axisPointer': {
                        'type': 'object',
                        'title': _t('Axis Pointer'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'type': {
                                'type': 'string',
                                'title': _t('Type'),
                                'default': 'shadow'
                            }
                        }
                    },
                    'formatter': {
                        'type': 'string',
                        'title': _t('Formatter'),
                        'default': ''
                    },
                    'label': {
                        'type': 'object',
                        'title': _t('Label'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'precision': {
                                'type': 'string',
                                'title': _t('Precision'),
                                'default': 'auto'
                            },
                            'formatter': {
                                'type': 'string',
                                'title': _t('Formatter'),
                                'default': ''
                            },
                            'margin': {
                                'type': 'integer',
                                'title': _t('Margin'),
                                'default': 0x8
                            },
                            'color': {
                                'type': 'string',
                                'title': _t('Color'),
                                'format': 'color',
                                'default': '#fff'
                            },
                            'fontStyle': {
                                'type': 'string',
                                'title': _t('Font Style'),
                                'default': 'normal'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'normal'
                            },
                            'fontFamily': {
                                'type': 'string',
                                'title': _t('Font Family'),
                                'default': 'sans-serif'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '12'
                            },
                            'lineHeight': {
                                'type': 'string',
                                'title': _t('Line Height'),
                                'default': '20'
                            },
                            'backgroundColor': {
                                'type': 'string',
                                'title': _t('Background Color'),
                                'format': 'color',
                                'default': 'auto'
                            },
                            'width': {
                                'type': 'string',
                                'title': _t('Width'),
                                'default': 'auto'
                            },
                            'height': {
                                'type': 'string',
                                'title': _t('Height'),
                                'default': 'auto'
                            },
                            'textBorderColor': {
                                'type': 'string',
                                'title': _t('Text Border Color'),
                                'format': 'color',
                                'default': '#00000000'
                            },
                            'textBorderWidth': {
                                'type': 'string',
                                'title': _t('Text Border Width'),
                                'default': '0'
                            },
                            'textShadowColor': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Text Shadow Color'),
                                'default': '#00000000'
                            },
                            'textShadowBlur': {
                                'type': 'string',
                                'title': _t('Text Shadow Blur'),
                                'default': '0'
                            },
                            'textShadowOffsetX': {
                                'type': 'string',
                                'title': _t('Text Shadow Offset X'),
                                'default': '0'
                            },
                            'textShadowOffsetY': {
                                'type': 'string',
                                'title': _t('Text Shadow Offset Y'),
                                'default': '0'
                            },
                            'overflow': {
                                'type': 'string',
                                'title': _t('Overflow'),
                                'default': 'auto'
                            },
                            'ellipsis': {
                                'type': 'boolean',
                                'title': _t('Ellipsis'),
                                'default': ![]
                            },
                            'padding': {
                                'type': 'string',
                                'title': _t('Padding'),
                                'default': '5'
                            },
                            'borderColor': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Border Color'),
                                'default': '#333'
                            },
                            'borderWidth': {
                                'type': 'string',
                                'title': _t('Border Width'),
                                'default': '0'
                            },
                            'shadowBlur': {
                                'type': 'string',
                                'title': _t('Shadow Blur'),
                                'default': '3'
                            },
                            'shadowColor': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Shadow Color'),
                                'default': '#aaa'
                            },
                            'shadowOffsetX': {
                                'type': 'string',
                                'title': _t('Shadow Offset X'),
                                'default': '0'
                            },
                            'shadowOffsetY': {
                                'type': 'string',
                                'title': _t('Shadow Offset Y'),
                                'default': '0'
                            },
                            'opacity': {
                                'type': 'string',
                                'title': _t('Opacity'),
                                'default': '1'
                            }
                        }
                    }
                }
            }, _0x2aeca6 = {
                'title': _t('Legend'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'show': {
                        'type': 'boolean',
                        'title': _t('Show'),
                        'default': ![]
                    },
                    'left': {
                        'type': 'string',
                        'title': _t('Left'),
                        'default': 'auto'
                    },
                    'top': {
                        'type': 'string',
                        'title': _t('Top'),
                        'default': 'auto'
                    },
                    'right': {
                        'type': 'string',
                        'title': _t('Right'),
                        'default': 'auto'
                    },
                    'bottom': {
                        'type': 'string',
                        'title': _t('Bottom'),
                        'default': 'auto'
                    },
                    'formatter': {
                        'type': 'string',
                        'title': _t('Formatter'),
                        'default': '{name}'
                    },
                    'textStyle': {
                        'type': 'object',
                        'title': _t('Text Style'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'color': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Color'),
                                'default': '#333'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '12'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'normal'
                            }
                        }
                    }
                }
            }, _0x27f1ac = {
                'type': 'object',
                'title': _t('Grid'),
                'options': { 'collapsed': !![] },
                'properties': {
                    'show': {
                        'type': 'boolean',
                        'title': _t('Show'),
                        'default': ![]
                    },
                    'left': {
                        'type': 'string',
                        'title': _t('Left'),
                        'default': '10%'
                    },
                    'top': {
                        'type': 'string',
                        'title': _t('Top'),
                        'default': '60'
                    },
                    'right': {
                        'type': 'string',
                        'title': _t('Right'),
                        'default': '10%'
                    },
                    'bottom': {
                        'type': 'string',
                        'title': _t('Bottom'),
                        'default': '60'
                    },
                    'width': {
                        'type': 'string',
                        'title': _t('Width'),
                        'default': 'auto'
                    },
                    'height': {
                        'type': 'string',
                        'title': _t('Height'),
                        'default': 'auto'
                    },
                    'containLabel': {
                        'type': 'boolean',
                        'title': _t('Contain Label'),
                        'default': ![]
                    },
                    'backgroundColor': {
                        'type': 'string',
                        'format': 'color',
                        'title': _t('Background Color'),
                        'default': '#00000000'
                    },
                    'borderColor': {
                        'type': 'string',
                        'format': 'color',
                        'title': _t('Border Color'),
                        'default': '#ccc'
                    },
                    'borderWidth': {
                        'type': 'integer',
                        'title': _t('Border Width'),
                        'default': 0x1
                    }
                }
            }, _0x40ef8a = {
                'title': _t('X Axis'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'show': {
                        'type': 'boolean',
                        'title': _t('Show'),
                        'default': !![]
                    },
                    'name': {
                        'type': 'string',
                        'title': _t('Name'),
                        'default': ''
                    },
                    'nameLocation': {
                        'type': 'string',
                        'title': _t('Name Location'),
                        'enum': [
                            'start',
                            'middle',
                            'center',
                            'end'
                        ],
                        'default': 'end'
                    },
                    'nameGap': {
                        'type': 'integer',
                        'title': _t('Name Gap'),
                        'default': 0xf
                    },
                    'nameRotate': {
                        'type': 'integer',
                        'title': _t('Name Rotate'),
                        'default': 0x0
                    },
                    'nameTextStyle': {
                        'type': 'object',
                        'title': _t('Name Text Style'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'color': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Color'),
                                'default': '#333'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '12'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'bold'
                            }
                        }
                    },
                    'axisLabel': {
                        'type': 'object',
                        'title': _t('Axis Label'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'interval': {
                                'type': 'string',
                                'title': _t('Interval'),
                                'default': 'auto'
                            },
                            'rotate': {
                                'type': 'integer',
                                'title': _t('Rotate'),
                                'default': 0x0
                            },
                            'margin': {
                                'type': 'integer',
                                'title': _t('Margin'),
                                'default': 0x8
                            },
                            'textStyle': {
                                'type': 'object',
                                'title': _t('Text Style'),
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'title': _t('Color'),
                                        'format': 'color',
                                        'default': '#333'
                                    },
                                    'fontSize': {
                                        'type': 'string',
                                        'title': _t('Font Size'),
                                        'default': '12'
                                    },
                                    'fontWeight': {
                                        'type': 'string',
                                        'title': _t('Font Weight'),
                                        'default': 'normal'
                                    }
                                }
                            },
                            'formatter': {
                                'type': 'string',
                                'title': _t('Formatter'),
                                'default': '{value}'
                            }
                        }
                    },
                    'splitLine': {
                        'type': 'object',
                        'title': _t('Split Line'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': ![]
                            },
                            'lineStyle': {
                                'type': 'object',
                                'title': _t('Line Style'),
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Color'),
                                        'default': ['#ccc']
                                    },
                                    'width': {
                                        'type': 'integer',
                                        'title': _t('Width'),
                                        'default': 0x1
                                    },
                                    'type': {
                                        'type': 'string',
                                        'title': _t('Type'),
                                        'default': 'solid'
                                    },
                                    'dashOffset': {
                                        'type': 'integer',
                                        'title': _t('Dash Offset'),
                                        'default': 0x0
                                    },
                                    'Cap': {
                                        'type': 'string',
                                        'title': _t('Cap'),
                                        'default': 'butt'
                                    },
                                    'jion': {
                                        'type': 'string',
                                        'title': _t('Jion'),
                                        'default': 'miter'
                                    },
                                    'miterLimit': {
                                        'type': 'integer',
                                        'title': _t('Miter Limit'),
                                        'default': 0xa
                                    },
                                    'shadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'opacity': {
                                        'type': 'integer',
                                        'title': _t('Opacity'),
                                        'default': 0x1
                                    }
                                }
                            }
                        }
                    }
                }
            }, _0x1e340c = {
                'title': _t('Y Axis'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'show': {
                        'type': 'boolean',
                        'title': _t('Show'),
                        'default': ![]
                    },
                    'name': {
                        'type': 'string',
                        'title': _t('Name'),
                        'default': ''
                    },
                    'position': {
                        'type': 'string',
                        'title': _t('Position'),
                        'enum': [
                            'left',
                            'right'
                        ],
                        'default': 'left'
                    },
                    'offset': {
                        'type': 'integer',
                        'title': _t('Offset'),
                        'default': 0x0
                    },
                    'nameLocation': {
                        'type': 'string',
                        'title': _t('Name Location'),
                        'default': 'end'
                    },
                    'nameTextStyle': {
                        'type': 'object',
                        'title': _t('Name Text Style'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'color': {
                                'type': 'string',
                                'title': _t('Color'),
                                'format': 'color',
                                'default': '#333'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '12'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'bold'
                            }
                        }
                    },
                    'axisLabel': {
                        'type': 'object',
                        'title': _t('Axis Label'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'interval': {
                                'type': 'string',
                                'title': _t('Interval'),
                                'default': 'auto'
                            },
                            'rotate': {
                                'type': 'string',
                                'title': _t('Rotate'),
                                'default': '0'
                            },
                            'margin': {
                                'type': 'integer',
                                'title': _t('Margin'),
                                'default': 0x8
                            },
                            'formatter': {
                                'type': 'string',
                                'title': _t('Formatter'),
                                'format': 'textarea',
                                'default': '{value}'
                            },
                            'textStyle': {
                                'type': 'object',
                                'title': _t('Text Style'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'title': _t('Color'),
                                        'format': 'color',
                                        'default': '#333'
                                    },
                                    'fontSize': {
                                        'type': 'string',
                                        'title': _t('Font Size'),
                                        'default': '12'
                                    },
                                    'fontWeight': {
                                        'type': 'string',
                                        'title': _t('Font Weight'),
                                        'default': 'normal'
                                    }
                                }
                            }
                        },
                        'formatter': {
                            'type': 'string',
                            'title': _t('Formatter'),
                            'default': ''
                        }
                    },
                    'splitLine': {
                        'type': 'object',
                        'title': _t('Split Line'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': ![]
                            },
                            'lineStyle': {
                                'type': 'object',
                                'title': _t('Line Style'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Color'),
                                        'default': ['#ccc']
                                    },
                                    'width': {
                                        'type': 'integer',
                                        'title': _t('Width'),
                                        'default': 0x1
                                    },
                                    'type': {
                                        'type': 'string',
                                        'title': _t('Type'),
                                        'default': 'solid'
                                    },
                                    'dashOffset': {
                                        'type': 'integer',
                                        'title': _t('Dash Offset'),
                                        'default': 0x0
                                    },
                                    'Cap': {
                                        'type': 'string',
                                        'title': _t('Cap'),
                                        'default': 'butt'
                                    },
                                    'jion': {
                                        'type': 'string',
                                        'title': _t('Jion'),
                                        'default': 'miter'
                                    },
                                    'miterLimit': {
                                        'type': 'integer',
                                        'title': _t('Miter Limit'),
                                        'default': 0xa
                                    },
                                    'shadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'opacity': {
                                        'type': 'integer',
                                        'title': _t('Opacity'),
                                        'default': 0x1
                                    }
                                }
                            }
                        }
                    }
                }
            }, _0x5d7822 = {
                'title': _t('Line Chart'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'stack': {
                        'type': 'string',
                        'title': _t('Stack'),
                        'default': ''
                    },
                    'smooth': {
                        'type': 'boolean',
                        'title': _t('Smooth'),
                        'default': ![]
                    },
                    'symbol': {
                        'type': 'string',
                        'title': _t('Symbol'),
                        'default': 'emptyCircle'
                    },
                    'symbolSize': {
                        'type': 'string',
                        'title': _t('Symbol Size'),
                        'default': '4'
                    },
                    'symbolRotate': {
                        'type': 'string',
                        'title': _t('Symbol Rotate'),
                        'default': '0'
                    },
                    'showSymbol': {
                        'type': 'boolean',
                        'title': _t('Show Symbol'),
                        'default': !![]
                    },
                    'showAllSymbol': {
                        'type': 'boolean',
                        'title': _t('Show All Symbol'),
                        'default': ![]
                    },
                    'connectNulls': {
                        'type': 'boolean',
                        'title': _t('Connect Nulls'),
                        'default': ![]
                    },
                    'clipOverflow': {
                        'type': 'boolean',
                        'title': _t('Clip Overflow'),
                        'default': !![]
                    },
                    'step': {
                        'type': 'boolean',
                        'title': _t('Step'),
                        'default': ![]
                    },
                    'label': {
                        'type': 'object',
                        'title': _t('Label'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': ![]
                            },
                            'position': {
                                'type': 'string',
                                'title': _t('Position'),
                                'default': 'top'
                            },
                            'color': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Color'),
                                'default': '#000'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '12'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'normal'
                            },
                            'formatter': {
                                'type': 'string',
                                'title': _t('Formatter'),
                                'default': ''
                            }
                        }
                    },
                    'lineStyle': {
                        'type': 'object',
                        'title': _t('Line Style'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'color': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Color'),
                                'default': ''
                            },
                            'width': {
                                'type': 'string',
                                'title': _t('Width'),
                                'default': '2'
                            },
                            'type': {
                                'type': 'string',
                                'title': _t('Type'),
                                'default': 'solid'
                            },
                            'shadowBlur': {
                                'type': 'number',
                                'title': _t('Shadow Blur'),
                                'default': 0x0
                            },
                            'shadowColor': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Shadow Color'),
                                'default': '#00000000'
                            },
                            'shadowOffsetX': {
                                'type': 'number',
                                'title': _t('Shadow Offset X'),
                                'default': 0x0
                            },
                            'shadowOffsetY': {
                                'type': 'number',
                                'title': _t('Shadow Offset Y'),
                                'default': 0x0
                            },
                            'opacity': {
                                'type': 'number',
                                'title': _t('Opacity'),
                                'default': 0x1
                            }
                        }
                    }
                }
            }, _0x194372 = {
                'title': _t('Bar Chart'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'stack': {
                        'type': 'string',
                        'title': _t('Stack'),
                        'default': ''
                    },
                    'barWidth': {
                        'type': 'string',
                        'title': _t('Bar Width'),
                        'default': 'auto'
                    },
                    'barMaxWidth': {
                        'type': 'string',
                        'title': _t('Bar Max Width'),
                        'default': 'auto'
                    },
                    'barMinHeight': {
                        'type': 'string',
                        'title': _t('Bar Min Height'),
                        'default': '0'
                    },
                    'barGap': {
                        'type': 'string',
                        'title': _t('Bar Gap'),
                        'default': '30%'
                    },
                    'barCategoryGap': {
                        'type': 'string',
                        'title': _t('Bar Category Gap'),
                        'default': '20%'
                    },
                    'label': {
                        'type': 'object',
                        'title': _t('Label'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': ![]
                            },
                            'position': {
                                'type': 'string',
                                'title': _t('Position'),
                                'default': 'top'
                            },
                            'color': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Color'),
                                'default': '#000'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '12'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'normal'
                            },
                            'formatter': {
                                'type': 'string',
                                'title': _t('Formatter'),
                                'default': ''
                            }
                        }
                    },
                    'itemStyle': {
                        'type': 'object',
                        'title': _t('Item Style'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'color': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Color'),
                                'default': ''
                            },
                            'barBorderColor': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Bar Border Color'),
                                'default': '#00000000'
                            },
                            'barBorderWidth': {
                                'type': 'string',
                                'title': _t('Bar Border Width'),
                                'default': '0'
                            },
                            'barBorderRadius': {
                                'type': 'string',
                                'title': _t('Bar Border Radius'),
                                'default': '0'
                            },
                            'barBorderWidth': {
                                'type': 'string',
                                'title': _t('Bar Border Width'),
                                'default': '0'
                            },
                            'barBorderColor': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Bar Border Color'),
                                'default': '#00000000'
                            },
                            'shadowBlur': {
                                'type': 'string',
                                'title': _t('Shadow Blur'),
                                'default': '0'
                            },
                            'shadowColor': {
                                'type': 'string',
                                'format': 'color',
                                'title': _t('Shadow Color'),
                                'default': '#00000000'
                            },
                            'shadowOffsetX': {
                                'type': 'string',
                                'title': _t('Shadow Offset X'),
                                'default': '0'
                            },
                            'shadowOffsetY': {
                                'type': 'string',
                                'title': _t('Shadow Offset Y'),
                                'default': '0'
                            },
                            'opacity': {
                                'type': 'string',
                                'title': _t('Opacity'),
                                'default': '1'
                            },
                            'emphasis': {
                                'type': 'object',
                                'title': _t('Emphasis'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Color'),
                                        'default': ''
                                    },
                                    'barBorderColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Bar Border Color'),
                                        'default': '#00000000'
                                    },
                                    'barBorderWidth': {
                                        'type': 'string',
                                        'title': _t('Bar Border Width'),
                                        'default': '0'
                                    },
                                    'barBorderRadius': {
                                        'type': 'string',
                                        'title': _t('Bar Border Radius'),
                                        'default': '0'
                                    },
                                    'barBorderWidth': {
                                        'type': 'string',
                                        'title': _t('Bar Border Width'),
                                        'default': '0'
                                    },
                                    'barBorderColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Bar Border Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowBlur': {
                                        'type': 'string',
                                        'title': _t('Shadow Blur'),
                                        'default': '0'
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowOffsetX': {
                                        'type': 'string',
                                        'title': _t('Shadow Offset X'),
                                        'default': '0'
                                    },
                                    'shadowOffsetY': {
                                        'type': 'string',
                                        'title': _t('Shadow Offset Y'),
                                        'default': '0'
                                    },
                                    'opacity': {
                                        'type': 'string',
                                        'title': _t('Opacity'),
                                        'default': '1'
                                    }
                                }
                            }
                        }
                    }
                }
            }, _0x26cce6 = {
                'title': _t('Pie Chart'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'radius': {
                        'type': 'array',
                        'title': _t('Radius'),
                        'items': {
                            'type': 'string',
                            'title': _t('Radius')
                        },
                        'default': [
                            '0%',
                            '75%'
                        ]
                    },
                    'center': {
                        'type': 'array',
                        'title': _t('Center'),
                        'items': {
                            'type': 'string',
                            'title': _t('Center')
                        },
                        'default': [
                            '50%',
                            '50%'
                        ]
                    },
                    'startAngle': {
                        'type': 'integer',
                        'title': _t('Start Angle'),
                        'default': 0x5a
                    },
                    'minAngle': {
                        'type': 'string',
                        'title': _t('Min Angle'),
                        'default': '0'
                    },
                    'clockwise': {
                        'type': 'boolean',
                        'title': _t('Clockwise'),
                        'default': !![]
                    },
                    'avoidLabelOverlap': {
                        'type': 'boolean',
                        'title': _t('Avoid Label Overlap'),
                        'default': !![]
                    },
                    'stillShowZeroSum': {
                        'type': 'boolean',
                        'title': _t('Still Show Zero Sum'),
                        'default': !![]
                    },
                    'z': {
                        'type': 'integer',
                        'title': _t('Z'),
                        'default': 0x2
                    },
                    'label': {
                        'type': 'object',
                        'title': _t('Label'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'position': {
                                'type': 'string',
                                'title': _t('Position'),
                                'default': 'outside'
                            },
                            'color': {
                                'type': 'string',
                                'title': _t('Color'),
                                'format': 'color',
                                'default': '#000'
                            },
                            'fontSize': {
                                'type': 'string',
                                'title': _t('Font Size'),
                                'default': '12'
                            },
                            'fontWeight': {
                                'type': 'string',
                                'title': _t('Font Weight'),
                                'default': 'normal'
                            },
                            'formatter': {
                                'type': 'string',
                                'title': _t('Formatter'),
                                'default': '{b}: {d}'
                            }
                        }
                    }
                }
            }, _0x55163d = {
                'title': _t('Rada Chart'),
                'type': 'object',
                'options': { 'collapsed': !![] },
                'properties': {
                    'radius': {
                        'type': 'string',
                        'title': _t('Radius'),
                        'default': '75%'
                    },
                    'center': {
                        'type': 'string',
                        'title': _t('Center'),
                        'default': '50%,50%'
                    },
                    'startAngle': {
                        'type': 'string',
                        'title': _t('Start Angle'),
                        'default': '90'
                    },
                    'axisName': {
                        'type': 'object',
                        'title': _t('Axis Name'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            }
                        }
                    },
                    'nameGap': {
                        'type': 'string',
                        'title': _t('Name Gap'),
                        'default': '15'
                    },
                    'splitNumber': {
                        'type': 'string',
                        'title': _t('Split Number'),
                        'default': '5'
                    },
                    'shape': {
                        'type': 'string',
                        'title': _t('Shape'),
                        'enum': [
                            'polygon',
                            'circle'
                        ],
                        'default': 'polygon'
                    },
                    'scale': {
                        'type': 'boolean',
                        'title': _t('Scale'),
                        'default': ![]
                    },
                    'slient': {
                        'type': 'boolean',
                        'title': _t('Slient'),
                        'default': ![]
                    },
                    'triggerEvent': {
                        'type': 'boolean',
                        'title': _t('Trigger Event'),
                        'default': ![]
                    },
                    'axisLine': {
                        'type': 'object',
                        'title': _t('Axis Line'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'lineStyle': {
                                'type': 'object',
                                'title': _t('Line Style'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Color'),
                                        'default': '#ccc'
                                    },
                                    'width': {
                                        'type': 'integer',
                                        'title': _t('Width'),
                                        'default': 0x1
                                    },
                                    'type': {
                                        'type': 'string',
                                        'title': _t('Type'),
                                        'default': 'solid'
                                    },
                                    'dashOffset': {
                                        'type': 'integer',
                                        'title': _t('Dash Offset'),
                                        'default': 0x0
                                    },
                                    'cap': {
                                        'type': 'string',
                                        'title': _t('Cap'),
                                        'default': 'butt'
                                    },
                                    'join': {
                                        'type': 'string',
                                        'title': _t('Join'),
                                        'default': 'miter'
                                    },
                                    'miterLimit': {
                                        'type': 'integer',
                                        'title': _t('Miter Limit'),
                                        'default': 0xa
                                    },
                                    'shadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'opacity': {
                                        'type': 'integer',
                                        'title': _t('Opacity'),
                                        'default': 0x1
                                    }
                                }
                            }
                        }
                    },
                    'axisTick': {
                        'type': 'object',
                        'title': _t('Axis Tick'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'length': {
                                'type': 'string',
                                'title': _t('Length'),
                                'default': '5'
                            },
                            'lineStyle': {
                                'type': 'object',
                                'title': _t('Line Style'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Color'),
                                        'default': '#ccc'
                                    },
                                    'width': {
                                        'type': 'integer',
                                        'title': _t('Width'),
                                        'default': 0x1
                                    },
                                    'type': {
                                        'type': 'string',
                                        'title': _t('Type'),
                                        'default': 'solid'
                                    },
                                    'dashOffset': {
                                        'type': 'integer',
                                        'title': _t('Dash Offset'),
                                        'default': 0x0
                                    },
                                    'cap': {
                                        'type': 'string',
                                        'title': _t('Cap'),
                                        'default': 'butt'
                                    },
                                    'join': {
                                        'type': 'string',
                                        'title': _t('Join'),
                                        'default': 'miter'
                                    },
                                    'miterLimit': {
                                        'type': 'integer',
                                        'title': _t('Miter Limit'),
                                        'default': 0xa
                                    },
                                    'shadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'opacity': {
                                        'type': 'integer',
                                        'title': _t('Opacity'),
                                        'default': 0x1
                                    }
                                }
                            }
                        }
                    },
                    'axisLabel': {
                        'type': 'object',
                        'title': _t('Axis Label'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'interval': {
                                'type': 'string',
                                'title': _t('Interval'),
                                'default': 'auto'
                            },
                            'rotate': {
                                'type': 'string',
                                'title': _t('Rotate'),
                                'default': '0'
                            },
                            'margin': {
                                'type': 'integer',
                                'title': _t('Margin'),
                                'default': 0x8
                            },
                            'textStyle': {
                                'type': 'object',
                                'title': _t('Text Style'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'title': _t('Color'),
                                        'format': 'color',
                                        'default': '#333'
                                    },
                                    'fontSize': {
                                        'type': 'string',
                                        'title': _t('Font Size'),
                                        'default': '12'
                                    },
                                    'fontWeight': {
                                        'type': 'string',
                                        'title': _t('Font Weight'),
                                        'default': 'normal'
                                    },
                                    'fontStyle': {
                                        'type': 'string',
                                        'title': _t('Font Style'),
                                        'default': 'normal'
                                    },
                                    'align': {
                                        'type': 'string',
                                        'title': _t('Align'),
                                        'default': 'center'
                                    },
                                    'baseline': {
                                        'type': 'string',
                                        'title': _t('Baseline'),
                                        'default': 'middle'
                                    },
                                    'verticalAlign': {
                                        'type': 'string',
                                        'title': _t('Vertical Align'),
                                        'default': 'middle'
                                    },
                                    'lineHeight': {
                                        'type': 'string',
                                        'title': _t('Line Height'),
                                        'default': '12'
                                    },
                                    'width': {
                                        'type': 'string',
                                        'title': _t('Width'),
                                        'default': 'auto'
                                    },
                                    'height': {
                                        'type': 'string',
                                        'title': _t('Height'),
                                        'default': 'auto'
                                    },
                                    'textBorderColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Text Border Color'),
                                        'default': '#00000000'
                                    },
                                    'textBorderWidth': {
                                        'type': 'integer',
                                        'title': _t('Text Border Width'),
                                        'default': 0x0
                                    },
                                    'textShadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Text Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'textShadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Text Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'textShadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Text Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'textShadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Text Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'opacity': {
                                        'type': 'integer',
                                        'title': _t('Opacity'),
                                        'default': 0x1
                                    },
                                    'backgroundColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Background Color'),
                                        'default': '#00000000'
                                    },
                                    'borderColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Border Color'),
                                        'default': '#00000000'
                                    },
                                    'borderWidth': {
                                        'type': 'integer',
                                        'title': _t('Border Width'),
                                        'default': 0x0
                                    },
                                    'borderRadius': {
                                        'type': 'integer',
                                        'title': _t('Border Radius'),
                                        'default': 0x0
                                    },
                                    'padding': {
                                        'type': 'string',
                                        'title': _t('Padding'),
                                        'default': 0x0
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'width': {
                                        'type': 'string',
                                        'title': _t('Width'),
                                        'default': 'auto'
                                    },
                                    'height': {
                                        'type': 'string',
                                        'title': _t('Height'),
                                        'default': 'auto'
                                    }
                                }
                            }
                        }
                    },
                    'splitLine': {
                        'type': 'object',
                        'title': _t('Split Line'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'lineStyle': {
                                'type': 'object',
                                'title': _t('Line Style'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Color'),
                                        'default': '#ccc'
                                    },
                                    'width': {
                                        'type': 'integer',
                                        'title': _t('Width'),
                                        'default': 0x1
                                    },
                                    'type': {
                                        'type': 'string',
                                        'title': _t('Type'),
                                        'default': 'solid'
                                    },
                                    'dashOffset': {
                                        'type': 'integer',
                                        'title': _t('Dash Offset'),
                                        'default': 0x0
                                    },
                                    'cap': {
                                        'type': 'string',
                                        'title': _t('Cap'),
                                        'default': 'butt'
                                    },
                                    'join': {
                                        'type': 'string',
                                        'title': _t('Join'),
                                        'default': 'miter'
                                    },
                                    'miterLimit': {
                                        'type': 'integer',
                                        'title': _t('Miter Limit'),
                                        'default': 0xa
                                    },
                                    'shadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'opacity': {
                                        'type': 'integer',
                                        'title': _t('Opacity'),
                                        'default': 0x1
                                    }
                                }
                            }
                        }
                    },
                    'splitArea': {
                        'type': 'object',
                        'title': _t('Split Area'),
                        'options': { 'collapsed': !![] },
                        'properties': {
                            'show': {
                                'type': 'boolean',
                                'title': _t('Show'),
                                'default': !![]
                            },
                            'areaStyle': {
                                'type': 'object',
                                'title': _t('Area Style'),
                                'options': { 'collapsed': !![] },
                                'properties': {
                                    'color': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Color'),
                                        'default': ['#ccc']
                                    },
                                    'shadowBlur': {
                                        'type': 'integer',
                                        'title': _t('Shadow Blur'),
                                        'default': 0x0
                                    },
                                    'shadowColor': {
                                        'type': 'string',
                                        'format': 'color',
                                        'title': _t('Shadow Color'),
                                        'default': '#00000000'
                                    },
                                    'shadowOffsetX': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset X'),
                                        'default': 0x0
                                    },
                                    'shadowOffsetY': {
                                        'type': 'integer',
                                        'title': _t('Shadow Offset Y'),
                                        'default': 0x0
                                    },
                                    'opacity': {
                                        'type': 'integer',
                                        'title': _t('Opacity'),
                                        'default': 0x1
                                    }
                                }
                            }
                        }
                    }
                }
            }, _0x21922d = {
                'title': _t('Color'),
                'type': 'array',
                'format': 'table',
                'uniqueItems': !![],
                'options': { 'collapsed': !![] },
                'items': {
                    'type': 'string',
                    'format': 'color',
                    'title': _t('Color'),
                    'default': '#000000'
                },
                'default': [
                    '#5470c6',
                    '#91cc75',
                    '#fac858',
                    '#ee6666',
                    '#73c0de',
                    '#3ba272',
                    '#fc8452',
                    '#9a60b4',
                    '#ea7ccc'
                ]
            }, _0x32bfa4 = {
                'line': _0x5d7822,
                'bar': _0x194372,
                'pie': _0x26cce6,
                'rada': _0x55163d
            };
        let _0x1ee94f = {}, _0x3ea012 = _0x33b76b['title'];
        if (Array[_0x228fde(0xdd)](_0x3ea012))
            for (let _0x52ae7e = 0x0; _0x52ae7e < _0x3ea012[_0x228fde(0xfc)]; _0x52ae7e++) {
                const _0x3c1204 = _0x3ea012[_0x52ae7e] || {};
                'x' in _0x3c1204 && (_0x3c1204['left'] = _0x3c1204['x'], delete _0x3c1204['x']), 'y' in _0x3c1204 && (_0x3c1204['top'] = _0x3c1204['y'], delete _0x3c1204['y']);
            }
        else
            _0x3ea012 && ('x' in _0x3ea012 && (_0x3ea012['left'] = _0x3ea012['x'], delete _0x3ea012['x']), 'y' in _0x3ea012 && (_0x3ea012['top'] = _0x3ea012['y'], delete _0x3ea012['y']));
        this[_0x228fde(0xe8)](_0x54bd7e, _0x3ea012 || {}), _0x1ee94f['title'] = _0x54bd7e;
        let _0x17895b = _0x33b76b['legend'];
        if (Array[_0x228fde(0xdd)](_0x17895b))
            for (let _0x2a37b9 = 0x0; _0x2a37b9 < _0x17895b[_0x228fde(0xfc)]; _0x2a37b9++) {
                const _0x2bb166 = _0x17895b[_0x2a37b9] || {};
                Object[_0x228fde(0xe1)](_0x2bb166)[_0x228fde(0xfc)] > 0x0 && (_0x2bb166['show'] = !![]);
            }
        else
            _0x17895b && Object['keys'](_0x17895b)[_0x228fde(0xfc)] > 0x0 && (_0x17895b['show'] = !![]);
        this[_0x228fde(0xe8)](_0x2aeca6, _0x17895b || {}), _0x1ee94f['legend'] = _0x2aeca6, this[_0x228fde(0xe8)](_0x27f1ac, _0x33b76b['grid'] || {}, _t('Grid')), _0x1ee94f['grid'] = _0x27f1ac, this[_0x228fde(0xe8)](_0x1ffe22, _0x33b76b['tooltip'] || {}), _0x1ee94f['tooltip'] = _0x1ffe22;
        this[_0x228fde(0x107)]('xAxis') && (this[_0x228fde(0x100)](_0x33b76b['xAxis'], _0x40ef8a), _0x1ee94f['xAxis'] = _0x40ef8a);
        if (this[_0x228fde(0x107)]('yAxis')) {
            const _0x24a21d = (_0x109a78, _0x1e5878, _0x21d4cd) => {
                let _0xd17616 = ![];
                for (let _0x28aa3e = 0x0; _0x28aa3e < _0x1e5878; _0x28aa3e++) {
                    const _0x97ad36 = _0x21d4cd[_0x28aa3e];
                    if (_0x97ad36 && (_0x97ad36['position'] === 'left' || !('position' in _0x97ad36))) {
                        _0xd17616 = !![];
                        break;
                    }
                }
                _0x1e5878 > 0x0 && _0xd17616 && !('position' in _0x109a78) && (_0x109a78['position'] = 'right');
            };
            this[_0x228fde(0x100)](_0x33b76b['yAxis'], _0x1e340c, _0x24a21d), _0x1ee94f['yAxis'] = _0x1e340c;
        }
        let _0x56429c = _0x33b76b['barMaxWidth'] || ![], _0x301b38 = {}, _0x5292db = {}, _0x208ea6 = _0x33b76b['series'] || [];
        for (let _0x2e3eeb = 0x0; _0x2e3eeb < _0x208ea6['length']; _0x2e3eeb++) {
            let _0x1fbd90 = _0x208ea6[_0x2e3eeb];
            _0x1fbd90['sequence'] = _0x2e3eeb, delete _0x1fbd90['data'];
            let _0x7453ea = _0x1fbd90[_0x228fde(0xe0)];
            if (_0x7453ea in _0x32bfa4) {
                let _0x460c3c = _0x32bfa4[_0x7453ea];
                _0x460c3c['properties']['sequence'] = {
                    'type': 'integer',
                    'title': _t('Sequence')
                }, _0x7453ea == 'pie' && (!Array[_0x228fde(0xdd)](_0x1fbd90['radius']) && (_0x1fbd90['radius'] = _0x228fde(0xe4) + _0x1fbd90['radius'])), _0x7453ea == 'bar' && (_0x56429c && (_0x1fbd90['barMaxWidth'] = _0x56429c)), this['normalize_value'](_0x32bfa4[_0x7453ea][_0x228fde(0xeb)], _0x1fbd90);
            }
            _0x7453ea in _0x301b38 ? (_0x301b38[_0x7453ea][_0x228fde(0x102)](_0x1fbd90), _0x5292db[_0x7453ea][_0x228fde(0x102)](_0x1fbd90)) : (_0x301b38[_0x7453ea] = [_0x1fbd90], _0x5292db[_0x7453ea] = [_0x1fbd90]);
        }
        for (let _0x4173f1 in _0x301b38) {
            _0x1ee94f[_0x4173f1] = {
                'type': 'array',
                'title': _t(_0x4173f1),
                'options': { 'collapsed': !![] },
                'items': _0x32bfa4[_0x4173f1],
                'default': _0x5292db[_0x4173f1]
            };
        }
        return _0x1ee94f['color'] = _0x21922d, _0x21922d[_0x228fde(0xe5)] = _0x33b76b['color'] || _0x21922d[_0x228fde(0xe5)], {
            'title': _t('Chart Settings'),
            'type': 'object',
            'properties': _0x1ee94f
        };
    }
    [a0_0x1ca741(0xf6)](_0x16e4f4) {
        const _0x139560 = a0_0x1ca741;
        if (!_0x16e4f4 || typeof _0x16e4f4 != 'string')
            return ![];
        return _0x16e4f4 = _0x16e4f4[_0x139560(0xf3)](), _0x16e4f4[_0x139560(0xef)]('#') || _0x16e4f4[_0x139560(0xef)]('rgb') || _0x16e4f4[_0x139560(0xef)]('rgba');
    }
    [a0_0x1ca741(0xdc)](_0x5c565d) {
        const _0xf2c6e8 = a0_0x1ca741;
        if (typeof _0x5c565d === 'function')
            return !![];
        if (!_0x5c565d || typeof _0x5c565d != 'string')
            return ![];
        _0x5c565d = _0x5c565d[_0xf2c6e8(0xf3)]();
        if (/function\s*\([^)]*\)\s*\{[^}]*\}|\([^)]*\)\s*=>\s*(\{[^}]*\}|\S)/['test'](_0x5c565d))
            return !![];
        return ![];
    }
    ['is_option_supported'](_0x10a5f5) {
        const _0x1371c4 = a0_0x1ca741;
        if (Object[_0x1371c4(0xe1)](this[_0x1371c4(0xff)]) == 0x0)
            return !![];
        return this['support_options'][_0x1371c4(0xd9)](_0x10a5f5);
    }
    [a0_0x1ca741(0xe9)](_0x2e5b13, _0x1b69a1) {
        const _0xd4c762 = a0_0x1ca741;
        if (Array['isArray'](_0x1b69a1)) {
            for (let _0x420fb3 = 0x0; _0x420fb3 < _0x1b69a1[_0xd4c762(0xfc)]; _0x420fb3++) {
                this['normalize_value'](_0x2e5b13, _0x1b69a1[_0x420fb3]);
            }
            return;
        }
        for (let _0x54e407 in _0x1b69a1) {
            if (!_0x2e5b13[_0xd4c762(0xd9)](_0x54e407)) {
                if (_0x54e407 == 'normal') {
                    let _0x1a2da0 = Object[_0xd4c762(0xe1)](_0x2e5b13), _0x4256f1 = {};
                    _0x4256f1['normal'] = {
                        'type': 'object',
                        'title': _t('Normal'),
                        'options': { 'collapsed': !![] },
                        'properties': { ..._0x2e5b13 }
                    }, Object['assign'](_0x2e5b13, _0x4256f1);
                    for (let _0x34a98c = 0x0; _0x34a98c < _0x1a2da0[_0xd4c762(0xfc)]; _0x34a98c++) {
                        delete _0x2e5b13[_0x1a2da0[_0x34a98c]];
                    }
                    this['normalize_value'](_0x2e5b13, _0x1b69a1);
                } else
                    delete _0x1b69a1[_0x54e407];
                continue;
            } else {
                let _0x33562e = _0x2e5b13[_0x54e407], _0x13927b = _0x1b69a1[_0x54e407], _0x185706 = this[_0xd4c762(0xdc)](_0x13927b);
                _0x185706 && (_0x33562e[_0xd4c762(0xe0)] = 'string', _0x1b69a1[_0x54e407] = _0x13927b[_0xd4c762(0xd8)]());
                if (_0x33562e['type'] == 'object') {
                    let _0x1cf7ad = _0x33562e[_0xd4c762(0xeb)];
                    if (Array[_0xd4c762(0xdd)](_0x13927b)) {
                        _0x2e5b13[_0x54e407] = {
                            'type': 'array',
                            'title': _t(_0x54e407),
                            'options': { 'collapsed': !![] },
                            'items': _0x1cf7ad,
                            'default': _0x13927b
                        };
                        for (let _0xee151c = 0x0; _0xee151c < _0x13927b[_0xd4c762(0xfc)]; _0xee151c++) {
                            this['normalize_value'](_0x1cf7ad, _0x13927b[_0xee151c]);
                        }
                    } else
                        this[_0xd4c762(0xe9)](_0x1cf7ad, _0x13927b);
                } else {
                    if (_0x33562e[_0xd4c762(0xe0)] == 'string' && this['is_fuction'](_0x1b69a1[_0x54e407])) {
                        let _0x59baf2 = _0x1b69a1[_0x54e407];
                        typeof _0x59baf2 === 'function' && (_0x59baf2 = _0x59baf2[_0xd4c762(0xd8)]());
                        _0x2e5b13[_0x54e407] = {
                            'type': 'string',
                            'title': _0x33562e['title'] || _0x54e407,
                            'format': 'textarea',
                            'options': {
                                'wysiwyg': ![],
                                'code_editor': 'javascript'
                            },
                            'default': _0x59baf2
                        };
                        continue;
                    }
                    if (_0x33562e[_0xd4c762(0xdf)] == 'color') {
                        let _0x299390 = null;
                        Array[_0xd4c762(0xdd)](_0x1b69a1[_0x54e407]) ? _0x299390 = _0x1b69a1[_0x54e407][0x0] : _0x299390 = _0x1b69a1[_0x54e407], _0x299390 in color_map && (_0x299390 = color_map[_0x299390]), _0x1b69a1[_0x54e407] = _0x299390, !this['is_color'](_0x299390) && (delete _0x2e5b13[_0x54e407], delete _0x1b69a1[_0x54e407]);
                    }
                    if (_0x33562e[_0xd4c762(0xe0)] == 'array') {
                        let _0x5a9afd = _0x1b69a1[_0x54e407];
                        !Array[_0xd4c762(0xdd)](_0x5a9afd) && (_0x5a9afd = _0x5a9afd['split'](','), _0x1b69a1[_0x54e407] = _0x5a9afd);
                    }
                    let _0x57b809 = _0x33562e[_0xd4c762(0xe0)];
                    if (_0x57b809 == 'string' && typeof _0x1b69a1[_0x54e407] != 'string') {
                        delete _0x2e5b13[_0x54e407], delete _0x1b69a1[_0x54e407];
                        continue;
                    } else {
                        if (_0x57b809 == 'integer' && typeof _0x1b69a1[_0x54e407] != 'number') {
                            delete _0x2e5b13[_0x54e407], delete _0x1b69a1[_0x54e407];
                            continue;
                        } else {
                            if (_0x57b809 == 'boolean' && typeof _0x1b69a1[_0x54e407] != 'boolean') {
                                delete _0x2e5b13[_0x54e407], delete _0x1b69a1[_0x54e407];
                                continue;
                            } else {
                                if (_0x57b809 == 'number' && typeof _0x1b69a1[_0x54e407] != 'number') {
                                    delete _0x2e5b13[_0x54e407], delete _0x1b69a1[_0x54e407];
                                    continue;
                                } else {
                                    if (_0x57b809 == 'array' && !Array[_0xd4c762(0xdd)](_0x1b69a1[_0x54e407])) {
                                        delete _0x2e5b13[_0x54e407], delete _0x1b69a1[_0x54e407];
                                        continue;
                                    }
                                }
                            }
                        }
                    }
                    _0x33562e['default'] = _0x1b69a1[_0x54e407];
                }
            }
        }
    }
    ['convertObjectSchemaToArraySchema'](_0x3d213e) {
        const _0x15d884 = a0_0x1ca741;
        return {
            'type': 'array',
            'title': _0x3d213e['title'],
            'options': { 'collapsed': !![] },
            'items': {
                'type': 'object',
                'title': _0x3d213e[_0x15d884(0xfa)],
                'options': { 'collapsed': !![] },
                'properties': _0x3d213e[_0x15d884(0xeb)]
            }
        };
    }
    [a0_0x1ca741(0xe8)](_0x2a28d5, _0x4fdea9) {
        const _0x2d4dae = a0_0x1ca741;
        Array[_0x2d4dae(0xdd)](_0x4fdea9) ? (_0x2a28d5 = this[_0x2d4dae(0xee)](_0x2a28d5), this[_0x2d4dae(0xe9)](_0x2a28d5[_0x2d4dae(0xf7)][_0x2d4dae(0xeb)], _0x4fdea9 || {})) : this[_0x2d4dae(0xe9)](_0x2a28d5['properties'], _0x4fdea9 || {});
    }
    [a0_0x1ca741(0x100)](_0x3b0072, _0x55c602, _0x420ec3 = null) {
        const _0x4612d9 = a0_0x1ca741;
        if (_0x3b0072) {
            if (Array[_0x4612d9(0xdd)](_0x3b0072)) {
                _0x55c602 = this[_0x4612d9(0xee)](_0x55c602);
                for (let _0x4cccfc = 0x0; _0x4cccfc < _0x3b0072['length']; _0x4cccfc++) {
                    const _0x8f6e14 = _0x3b0072[_0x4cccfc];
                    _0x8f6e14['show'] = !![], _0x420ec3 && _0x420ec3(_0x8f6e14, _0x4cccfc, _0x3b0072), this['normalize_value'](_0x55c602['items'][_0x4612d9(0xeb)], _0x8f6e14);
                }
                _0x55c602[_0x4612d9(0xe5)] = _0x3b0072 || [];
            } else
                _0x3b0072['show'] = !![], _0x420ec3 && _0x420ec3(_0x3b0072, 0x0, _0x3b0072), this[_0x4612d9(0xe9)](_0x55c602[_0x4612d9(0xeb)], _0x3b0072);
        }
    }
    [a0_0x1ca741(0xf8)]() {
        const _0x4b9a62 = a0_0x1ca741;
        super['setup'](), this['rootRef'] = useRef('root'), this['originalValue'] = this[_0x4b9a62(0x105)]['record'][_0x4b9a62(0x108)][this['props'][_0x4b9a62(0xe3)]], onWillStart(async () => {
            await loadJS('/ylhc_json_editor/static/libs/jsoneditor/jsoneditor.min.js'), await loadJS('/ylhc_json_editor/static/libs/color_picker/pickr.min.js'), await loadCSS('/ylhc_json_editor/static/libs/color_picker/themes/classic.min.css');
        }), useEffect(_0x305b92 => {
            const _0x5d590d = _0x4b9a62;
            return this[_0x5d590d(0xdb)](_0x305b92), () => {
                const _0x53b57b = _0x5d590d;
                this['editor'][_0x53b57b(0xde)]();
            };
        }, () => [this[_0x4b9a62(0x109)]['el']]);
    }
    ['_renderEdit'](_0x2b80a5) {
        const _0x52e9c9 = a0_0x1ca741;
        if (this['editor'])
            return;
        let _0x49a7bd = this[_0x52e9c9(0x105)]['record'][_0x52e9c9(0xfe)]['context'], _0x3012ed = _0x49a7bd['chart_options'] || {};
        if (_0x3012ed) {
            let _0x17124f = _0x3012ed;
            this[_0x52e9c9(0xfd)] = _0x17124f;
            if ('support_options' in _0x17124f) {
                let _0xf0c601 = _0x17124f['support_options'] || [];
                this[_0x52e9c9(0xff)] = {};
                for (let _0x12f0c6 = 0x0; _0x12f0c6 < _0xf0c601[_0x52e9c9(0xfc)]; _0x12f0c6++) {
                    this['support_options'][_0xf0c601[_0x12f0c6]] = !![];
                }
            }
        } else
            this[_0x52e9c9(0xfd)] = {};
        this[_0x52e9c9(0xe7)] = new JSONEditor(_0x2b80a5, {
            'theme': 'bootstrap4',
            'schema': this[_0x52e9c9(0xed)](this['originalValue']),
            'iconlib': 'fontawesome4',
            'collapsed': !![]
        }), this[_0x52e9c9(0xe7)]['on']('ready', () => {
            const _0x56c1c0 = _0x52e9c9;
            let _0xf98400 = !![];
            this[_0x56c1c0(0xe7)]['on']('change', () => {
                const _0x865bd9 = _0x56c1c0;
                if (_0xf98400) {
                    _0xf98400 = ![];
                    return;
                }
                let _0x198b9b = this[_0x865bd9(0xe7)]['getValue'](), _0xf3c99 = [], _0x208183 = [
                        'line',
                        'bar',
                        'pie',
                        'rada'
                    ];
                for (let _0x27d6ed = 0x0; _0x27d6ed < _0x208183['length']; _0x27d6ed++) {
                    let _0x4a0a03 = _0x208183[_0x27d6ed];
                    _0x4a0a03 in _0x198b9b && _0xf3c99['push'](..._0x198b9b[_0x4a0a03]);
                }
                _0xf3c99[_0x865bd9(0x106)]((_0x50058b, _0x1f3721) => {
                    const _0x541ebe = _0x865bd9;
                    return _0x50058b['sequence'] - _0x1f3721[_0x541ebe(0x101)];
                });
                for (let _0x2a48c6 = 0x0; _0x2a48c6 < _0x208183[_0x865bd9(0xfc)]; _0x2a48c6++) {
                    delete _0x198b9b[_0x208183[_0x2a48c6]];
                }
                _0x198b9b['series'] = _0xf3c99, this[_0x865bd9(0x105)][_0x865bd9(0x103)]['update']({ [this[_0x865bd9(0x105)][_0x865bd9(0xe3)]]: JSON[_0x865bd9(0xf0)](_0x198b9b) });
            });
        });
    }
}
;
JsonEditor[a0_0x1ca741(0xda)] = xml`<div class="d-flex flex-column" t-ref="root"></div>`;
export const jsonEditor = {
    'component': JsonEditor,
    'displayName': _t('Json Editor'),
    'supportedTypes': [
        'text',
        'char'
    ]
};
registry[a0_0x1ca741(0xe2)]('fields')[a0_0x1ca741(0x104)]('chart_option_editor', jsonEditor);