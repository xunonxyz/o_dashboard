/** @odoo-module **/

import { ActionDialog } from '@web/webclient/actions/action_dialog';
import { FormViewDialog } from "@web/views/view_dialogs/form_view_dialog";
import { SelectCreateDialog } from "@web/views/view_dialogs/select_create_dialog";
import { Dialog } from "@web/core/dialog/dialog";
import { X2ManyFieldDialog } from "@web/views/fields/relational_utils";
import { patch } from "@web/core/utils/patch";
import { useState } from "@odoo/owl";

Dialog.props = {
    ...Dialog.props,
    modal_style: {
        type: String,
        optional: true
    },
    size: {
        type: String,
        optional: true
    },
    extra_classes: {
        type: String,
        optional: true
    }
}

patch(Dialog.prototype, {
    setup() {
        super.setup(...arguments);
        
        this.modal_state = useState({
            size: this.props.size || 'lg',
            modal_style: this.props.modal_style || '',
            extra_classes: this.props.extra_classes || ''
        });
        
        const context = this.props.context || (this.props.actionProps && this.props.actionProps.context);
        if (context) {
            if (!this.modal_state.size && context.dialog_size) {
                this.modal_state.size = context.dialog_size;
            }
            if (!this.modal_state.modal_style && context.modal_style) {
                this.modal_state.modal_style = context.modal_style;
            }
            if (!this.modal_state.extra_classes && context.extra_classes) {
                this.modal_state.extra_classes = context.extra_classes;
            }
        }
    }
});

patch(ActionDialog.prototype, {
    setup() {
        super.setup(...arguments);

        this.modal_state = useState({
            size: this.props.size || 'lg',
            modal_style: this.props.modal_style || '',
            extra_classes: this.props.extra_classes || ''
        });

        debugger

        const actionProps = this.props && this.props.actionProps;
        const actionContext = actionProps && actionProps.context;

        if (actionContext) {
            if (!this.modal_state.size && actionContext.dialog_size) {
                this.modal_state.size = actionContext.dialog_size;
            }
            if (!this.modal_state.modal_style && actionContext.modal_style) {
                this.modal_state.modal_style = actionContext.modal_style;
            }
            if (!this.modal_state.extra_classes && actionContext.extra_classes) {
                this.modal_state.extra_classes = actionContext.extra_classes;
            }
        }
    }
});

ActionDialog.props = {
    ...ActionDialog.props,
    size: {
        type: String,
        optional: true
    },
    modal_style: {
        type: String,
        optional: true
    },
    extra_classes: {
        type: String,
        optional: true
    }
}

patch(FormViewDialog.prototype, {
    setup() {
        super.setup(...arguments);
        
        this.modal_state = useState({
            size: this.props.size || 'lg',
            modal_style: this.props.modal_style || '',
            extra_classes: this.props.extra_classes || ''
        });
        
        const context = this.props?.record?.context || {};
        if (context) {
            if (!this.modal_state.size && context.dialog_size) {
                this.modal_state.size = context.dialog_size;
            }
            if (!this.modal_state.modal_style && context.modal_style) {
                this.modal_state.modal_style = context.modal_style;
            }
            if (!this.modal_state.extra_classes && context.extra_classes) {
                this.modal_state.extra_classes = context.extra_classes;
            }
        }
    }
});

FormViewDialog.props = {
    ...FormViewDialog.props,
    size: {
        type: String,
        optional: true
    },
    modal_style: {
        type: String,
        optional: true
    },
    extra_classes: {
        type: String,
        optional: true
    }
}

patch(SelectCreateDialog.prototype, {
    setup() {
        super.setup(...arguments);
        
        this.modal_state = useState({
            size: this.props.size || 'lg',
            modal_style: this.props.modal_style || '',
            extra_classes: this.props.extra_classes || ''
        });
        
        const context = this.props.context;
        if (context) {
            if (!this.modal_state.size && context.dialog_size) {
                this.modal_state.size = context.dialog_size;
            }
            if (!this.modal_state.modal_style && context.modal_style) {
                this.modal_state.modal_style = context.modal_style;
            }
            if (!this.modal_state.extra_classes && context.extra_classes) {
                this.modal_state.extra_classes = context.extra_classes;
            }
        }
    }
});

SelectCreateDialog.props = {
    ...SelectCreateDialog.props,
    size: {
        type: String,
        optional: true
    },
    modal_style: {
        type: String,
        optional: true
    },
    extra_classes: {
        type: String,
        optional: true
    }
}

patch(X2ManyFieldDialog.prototype, {
    setup() {
        super.setup(...arguments);
        
        this.modal_state = useState({
            size: this.props.size || 'lg',
            modal_style: this.props.modal_style || '',
            extra_classes: this.props.extra_classes || ''
        });
        
        const context = this.props?.record?.context || {};
        if (context) {
            if (!this.modal_state.size && context.dialog_size) {
                this.modal_state.size = context.dialog_size;
            }
            if (!this.modal_state.modal_style && context.modal_style) {
                this.modal_state.modal_style = context.modal_style;
            }
            if (!this.modal_state.extra_classes && context.extra_classes) {
                this.modal_state.extra_classes = context.extra_classes;
            }
        }
    }
});

X2ManyFieldDialog.props = {
    ...X2ManyFieldDialog.props,
    size: {
        type: String,
        optional: true
    },
    modal_style: {
        type: String,
        optional: true
    },
    extra_classes: {
        type: String,
        optional: true
    }
}
