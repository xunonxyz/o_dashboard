// Import required modules from Odoo web framework
import { registry } from '@web/core/registry';
import { _t } from '@web/core/l10n/translation';
import { standardFieldProps } from '@web/views/fields/standard_field_props';
import { Component, xml, useEffect, useRef, markup } from '@odoo/owl';
import { useService } from '@web/core/utils/hooks';
import { evaluateExpr } from '@web/core/py_js/py';
import { session } from '@web/session';

/**
 * TemplateWidget Component
 * A custom widget for rendering templates with external data sources
 */
export class TemplateWidget extends Component {
    
    // Indicates whether the widget is in readonly mode
    get isReadonly() {
        return true;
    }
    
    // Get the template name from options
    get template() {
        return this.props.options.template;
    }
    
    /**
     * Convert string to markup for safe HTML rendering
     * @param {string} content - The content to convert
     * @returns {Markup} Safe markup object
     */
    doMarkup(content) {
        return markup(content);
    }
    
    /**
     * Setup component lifecycle
     * Initialize services, refs and event listeners
     */
    setup() {
        super.setup();
        
        // Initialize action service for handling actions
        this.action = useService('action');
        
        // Create reference to root DOM element
        this.rootRef = useRef('root');
        
        // Store JSON utility for data parsing
        this.JSON = JSON;
        
        // Store session data for user context
        this.uid = session.uid;
        this.company_id = session.company_id;
        
        // Get all template external data from registry
        let templateExternalEntries = registry.category('template_external').getEntries();
        
        // Convert registry entries to object for easy access
        this.external = templateExternalEntries.reduce((result, entry) => {
            result[entry[0]] = entry[1];
            return result;
        }, {});
        
        // Setup click event listener on root element
        useEffect(() => {
            if (this.rootRef && this.rootRef.el) {
                this.rootRef.el.addEventListener('click', this._onButtonClick.bind(this));
            }
            
            // Cleanup function to remove event listener
            return () => {
                if (this.rootRef && this.rootRef.el) {
                    this.rootRef.el.removeEventListener('click', this._onButtonClick.bind(this));
                }
            };
        }, () => [this.rootRef.el]);
    }
    
    /**
     * Handle button click events
     * Process action buttons with name, type and context attributes
     * @param {Event} event - The click event
     */
    _onButtonClick(event) {
        // Only process BUTTON elements
        if (event.target.tagName !== 'BUTTON') {
            return;
        }
        
        // Prevent default behavior and event propagation
        event.preventDefault();
        event.stopPropagation();
        
        // Extract action name from button attributes
        let actionName = event.target.attributes.name && event.target.attributes.name.value;
        if (!actionName) {
            return;
        }
        
        // Extract action type from button attributes
        let actionType = event.target.attributes.type.value;
        if (!actionType) {
            return;
        }
        
        // Extract and evaluate context from button attributes
        let actionContext = event.target.attributes.context && event.target.attributes.context.value || '{}';
        actionContext = evaluateExpr(actionContext, this.record.context);
        
        // Execute the action with appropriate parameters
        this.action.doActionButton({
            name: actionName,
            type: actionType,
            context: actionContext,
            resId: this.record.resId,
            resModel: this.record.resModel,
            onClose: async () => {
                // Reload the record and notify after action closes
                await this.record.model.root.load();
                this.record.model.notify();
            }
        });
    }
    
    // Get context from props record
    get context() {
        return this.props.record.context;
    }
    
    // Get record from props
    get record() {
        return this.props.record;
    }
}

// Define component props schema
TemplateWidget.props = {
    ...standardFieldProps,
    name: {
        type: String,
        optional: true
    },
    attrs: {
        type: Object,
        optional: true
    },
    options: {
        type: Object,
        optional: true
    },
    node: {
        type: Object,
        optional: true
    }
};

// Set display name for the widget
TemplateWidget.displayName = _t('Template');

// Define the component template
TemplateWidget.template = xml`
<div t-ref="root">
    <t t-call="{{ template }}" />
</div>`;

/**
 * Template widget configuration for view_widgets registry
 */
export const templateWidget = {
    component: TemplateWidget,
    extractProps: ({ attrs, options }) => {
        return {
            attrs: attrs,
            options: options
        };
    }
};

// Register the widget in view_widgets registry
registry.category('view_widgets').add('template_widget', templateWidget);

/**
 * Template field widget configuration for fields registry
 */
export const templateFieldWidget = {
    component: TemplateWidget,
    displayName: _t('Text'),
    supportedTypes: ['char', 'Char'],
    supportedOptions: [{
        label: _t('Text'),
        name: 'template',
        type: 'Char',
        help: _t('template')
    }],
    extractProps: ({ attrs, options }) => ({
        attrs: attrs,
        options: options
    })
};

// Register the field widget in fields registry
registry.category('fields').add('template_widget', templateFieldWidget);