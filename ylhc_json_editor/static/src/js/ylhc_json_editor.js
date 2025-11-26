
import { registry } from "@web/core/registry";
import { _t } from "@web/core/l10n/translation";
import { evaluateExpr } from "@web/core/py_js/py";
import { loadJS, loadCSS, loadBundle } from "@web/core/assets";
import { standardFieldProps } from "@web/views/fields/standard_field_props";

import {
    Component,
    xml,
    useRef,
    onWillStart,
    onMounted,
    onWillUnmount
} from "@odoo/owl";

// Common color mapping table
const COLOR_MAP = {
    "red": "#ff0000",
    "green": "#00ff00",
    "blue": "#0000ff",
    "yellow": "#ffff00",
    "cyan": "#00ffff",
    "magenta": "#ff00ff",
    "black": "#000000",
    "white": "#ffffff",
    "gray": "#808080",
    "grey": "#808080",
    "maroon": "#800000",
    "olive": "#808000",
    "purple": "#800080",
    "teal": "#008080",
    "navy": "#000080",
    "silver": "#c0c0c0",
    "lime": "#00ff00",
    "aqua": "#00ffff",
    "fuchsia": "#ff00ff",
    "orange": "#ffa500",
    "aliceblue": "#f0f8ff",
    "antiquewhite": "#faebd7",
    "aquamarine": "#7fffd4",
    "azure": "#f0ffff",
    "beige": "#f5f5dc",
    "transparent": "#00000000",
};

export class YlhcJsonEditorWidget extends Component {

    get isReadonly() {
        return this.props.readonly || false;
    }

    /**
     * Check if value is a color format
     */
    isColor(value) {
        if (!value || typeof value !== 'string') {
            return false;
        }
        value = value.trim().toLowerCase();
        return value.startsWith('#') || value.startsWith('rgb') || value.startsWith('rgba') || 
               value.startsWith('hsl') || value.startsWith('hsla') || COLOR_MAP.hasOwnProperty(value);
    }

    /**
     * Check if value is a function format
     */
    isFunction(value) {
        if (!value || typeof value !== 'string') {
            return false;
        }
        value = value.trim();
        return value.indexOf('function') !== -1 || value.indexOf('=>') !== -1;
    }

    /**
     * Normalize JSON values, perform type conversion and validation according to schema
     */
    normalizeValue(schema, jsonValue) {

        if (!jsonValue || typeof jsonValue !== 'object') {
            return;
        }

        for (let key in jsonValue) {

            if (!schema.hasOwnProperty(key)) {
                // If the field is not defined in the schema, delete it
                delete jsonValue[key];
                continue;
            }

            const schemaItem = schema[key];
            const value = jsonValue[key];

            if (schemaItem.type === 'object' && schemaItem.properties) {
                if (Array.isArray(value)) {
                    schema[key] = {
                        "type": "array",
                        "title": schemaItem.title || _t(key),
                        "options": {
                            "collapsed": true,
                        },
                        "items": schemaItem.properties,
                        "default": value
                    };
                    value.forEach(item => this.normalizeValue(schemaItem.properties, item));
                } else if (typeof value === 'object') {
                    this.normalizeValue(schemaItem.properties, value);
                }
            } else {
                this.validateAndNormalizeBasicType(schemaItem, jsonValue, key);
            }
        }
    }

    /**
     * Validate and normalize basic data types
     */
    validateAndNormalizeBasicType(schemaItem, jsonValue, key) {
        const value = jsonValue[key];
        const type = schemaItem.type;

        // Handle color format
        if (schemaItem.format === 'color') {
            let color = Array.isArray(value) ? value[0] : value;
            if (color in COLOR_MAP) {
                color = COLOR_MAP[color];
            }
            jsonValue[key] = color;
            if (!this.isColor(color)) {
                delete jsonValue[key];
                return;
            }
        }

        // Handle array type
        if (type === 'array' && !Array.isArray(value)) {
            // Try to split string by comma
            jsonValue[key] = typeof value === 'string' ? value.split(',') : [];
        }

        // Filter function type values
        if (type === 'string' && this.isFunction(value)) {
            delete jsonValue[key];
            return;
        }

        // Type validation
        if (!this.validateType(type, value)) {
            delete jsonValue[key];
            return;
        }

        // Set default value
        schemaItem.default = value;
    }

    /**
     * Validate data type
     */
    validateType(expectedType, value) {
        switch (expectedType) {
            case 'string':
                return typeof value === 'string';
            case 'integer':
            case 'number':
                return typeof value === 'number';
            case 'boolean':
                return typeof value === 'boolean';
            case 'array':
                return Array.isArray(value);
            case 'object':
                return typeof value === 'object' && value !== null && !Array.isArray(value);
            default:
                return true;
        }
    }

    /**
     * Get JSON editor configuration
     */
    getEditorConfig() {
        return {
            "theme": "bootstrap4",
            "iconlib": "fontawesome4",
            "collapsed": true,
            "disable_edit_json": false,
            "disable_properties": false,
            "disable_array_add": false,
            "disable_array_delete": false,
            "disable_array_reorder": false,
        };
    }

    setup() {
        super.setup();

        this.rootRef = useRef("root");
        this.originalValue = {};
        this.schema = {};

        onWillStart(async () => {
            await loadJS("/ylhc_json_editor/static/libs/jsoneditor/jsoneditor.js");
            await loadJS("/ylhc_json_editor/static/libs/color_picker/pickr.min.js");
            await loadJS("/ylhc_json_editor/static/libs/selectize/selectize.min.js");
            await loadCSS("/ylhc_json_editor/static/libs/color_picker/themes/classic.min.css");
            await loadCSS("/ylhc_json_editor/static/libs/selectize/selectize.min.css");
            await loadBundle("web.ace_lib");
            window.ace.config.set("basePath", "/web/static/lib/ace");
        });

        onMounted(() => {
            if (this.rootRef.el) {
                this._renderEditor(this.rootRef.el);
            }
        });

        onWillUnmount(() => {
            if (this.editor) {
                this.editor.destroy();
                this.editor = null;
            }
        });
    }

    /**
     * Parse JSON or evaluate expression string safely
     * Supports both expression evaluation and direct JSON parsing with fallback
     */
    _parseJSON(value, fieldName = '') {
        if (!value) {
            return null;
        }
        
        try {
            // Use Odoo expression evaluation to parse, supporting more formats than JSON.parse
            const result = typeof value === 'string' ? evaluateExpr(value) : value;
            if (result && typeof result === 'object') {
                return result;
            }
        } catch (e) {
            try {
                const result = value && typeof value === 'string' ? JSON.parse(value) : null;
                if (result && typeof result === 'object') {
                    return result;
                }
            } catch (parseErr) {
                console.warn(`Failed to parse JSON ${fieldName}:`, parseErr);
            }
        }
        return null;
    }

    /**
     * Render JSON editor
     */
    _renderEditor(el) {

        if (this.editor) {
            return;
        }

        // Get current field value
        const fieldValue = this.props.record.data[this.props.name];
        let jsonValue = {};
        
        if (fieldValue) {
            const parsed = this._parseJSON(fieldValue, 'field value');
            jsonValue = parsed || {};
        }

        // Get schema, can be obtained from multiple sources
        this.schema = this._getSchema(jsonValue);
        
        // Handle color values according to schema - only for fields with format='color'
        this._processColorValues(jsonValue, this.schema);
        
        // Normalize data
        this.normalizeValue(this.schema.properties || {}, jsonValue);
        this.originalValue = jsonValue;


        // Initialize JSON editor
        this.editor = new JSONEditor(el, {
            ...this.getEditorConfig(),
            schema: this.schema,
        });

        this.editor.on('ready', () => {

            // Listen for changes
            let isFirstChange = true;
            this.editor.on('change', () => {

                if (isFirstChange) {
                    isFirstChange = false;
                    return;
                }

                const value = this.editor.getValue();
                const jsonString = JSON.stringify(value);
                
                // Update record
                this.props.record.update({ 
                    [this.props.name]: jsonString 
                });
            });
        });
    }

    /**
     * Handle color values according to schema
     * Only perform color mapping for fields with format='color'
     * Support recursive handling of nested structures
     */
    _processColorValues(jsonValue, schema) {

        if (!schema || !jsonValue || typeof jsonValue !== 'object') {
            return;
        }

        // Handle object type
        if (schema.type === 'object' && schema.properties) {
            for (let key in jsonValue) {
                const property = schema.properties[key];
                if (property) {
                    if (property.format === 'color') {
                        if (jsonValue[key] in COLOR_MAP) {
                            jsonValue[key] = COLOR_MAP[jsonValue[key]];
                        }
                    } else if (property.type === 'object' || property.type === 'array') {
                        // Recursively handle nested structures
                        this._processColorValues(jsonValue[key], property);
                    }
                }
            }
        }
        // Handle array type
        else if (schema.type === 'array' && schema.items && Array.isArray(jsonValue)) {
            for (let i = 0; i < jsonValue.length; i++) {
                if (schema.items.format === 'color' && this.isColor(jsonValue[i])) {
                    // Handle color elements in array
                    if (jsonValue[i] in COLOR_MAP) {
                        jsonValue[i] = COLOR_MAP[jsonValue[i]];
                    }
                } else if (schema.items.type === 'object' || schema.items.type === 'array') {
                    // Recursively handle nested structures in array
                    this._processColorValues(jsonValue[i], schema.items);
                }
            }
        }
        // If schema has no explicit type but has properties, treat it as an object
        else if (schema.properties) {
            for (let key in jsonValue) {
                const property = schema.properties[key];
                if (property) {
                    if (property.format === 'color' && this.isColor(jsonValue[key])) {
                        if (jsonValue[key] in COLOR_MAP) {
                            jsonValue[key] = COLOR_MAP[jsonValue[key]];
                        }
                    } else if (property.type === 'object' || property.type === 'array') {
                        this._processColorValues(jsonValue[key], property);
                    }
                }
            }
        }
    }

    /**
     * Get JSON Schema
     * Can be obtained from context, field properties, or default schema
     */
    _getSchema(jsonValue) {

        // Get schema from the field specified by schemaField
        if (this.props.schemaField) {
            const schemaFieldValue = this.props.record.data[this.props.schemaField];
            if (schemaFieldValue) {
                const schemaFromField = this._parseJSON(schemaFieldValue, 'schema field');
                if (schemaFromField) {
                    return schemaFromField;
                }
            }
        }

        // Get schema from field properties
        if (this.props.schema) {
            return this.props.schema;
        }

        const context = this.props.record.evalContext.context || {};

        // Prioritize getting schema from context
        if (context.json_schema) {
            return context.json_schema;
        }

        // Generate default schema
        return this._generateDefaultSchema(jsonValue);
    }

    /**
     * Generate default schema based on JSON value
     */
    _generateDefaultSchema(jsonValue) {
        return {
            "title": _t("JSON Editor"),
            "type": "object",
            "properties": this._generatePropertiesFromValue(jsonValue)
        };
    }

    /**
     * Generate property schema based on value
     */
    _generatePropertiesFromValue(obj) {
        const properties = {};
        
        if (!obj || typeof obj !== 'object') {
            return properties;
        }

        for (const [key, value] of Object.entries(obj)) {
            properties[key] = this._generatePropertySchema(key, value);
        }

        return properties;
    }

    /**
     * Generate schema for a single property based on value
     */
    _generatePropertySchema(key, value) {

        const schema = {
            "title": _t(key.charAt(0).toUpperCase() + key.slice(1)),
        };

        if (Array.isArray(value)) {
            schema.type = "array";
            schema.items = {
                "type": this._getTypeFromValue(value[0])
            };
        } else {
            schema.type = this._getTypeFromValue(value);
        }

        // Check if it is a color value
        if (schema.type === 'string' && this.isColor(value)) {
            schema.format = 'color';
        }

        return schema;
    }

    /**
     * Infer type based on value
     */
    _getTypeFromValue(value) {
        if (value === null || value === undefined) {
            return 'string';
        }
        
        if (typeof value === 'boolean') {
            return 'boolean';
        }
        
        if (typeof value === 'number') {
            return Number.isInteger(value) ? 'integer' : 'number';
        }
        
        if (typeof value === 'string') {
            return 'string';
        }
        
        if (Array.isArray(value)) {
            return 'array';
        }
        
        if (typeof value === 'object') {
            return 'object';
        }
        
        return 'string';
    }
}

YlhcJsonEditorWidget.template = xml`<div class="o_field_ylhc_json_editor" t-ref="root"></div>`;

YlhcJsonEditorWidget.props = {
    ...standardFieldProps,
    "schemaField": {
        "type": String,
        "optional": true
    },
    "schema": {
        "type": Object,
        "optional": true
    }
}

export const ylhcJsonEditorWidget = {
    "component": YlhcJsonEditorWidget,
    "displayName": _t("YLHC JSON Editor"),
    "supportedTypes": ["text", "char"],
    "supportedOptions": [{
        "label": _t("Schema Field"),
        "name": "schema_field",
        "type": "string",
        "optional": true,
    }, {
        "label": _t("JSON Schema"),
        "name": "json_schema",
        "type": "object",
        "optional": true,
    }],
    "extractProps": ({ attrs, options }) => ({
        "schemaField": options.schema_field || attrs.schema_field,
        "schema": options.json_schema || attrs.json_schema,
    }),
};

registry.category("fields").add("json_editor", ylhcJsonEditorWidget); 