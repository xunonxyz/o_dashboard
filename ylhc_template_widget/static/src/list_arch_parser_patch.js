import { ListArchParser } from "@web/views/list/list_arch_parser";
import { patch } from "@web/core/utils/patch";


patch(ListArchParser.prototype, {
    parse(xmlDoc, models, modelName) {
        let result = super.parse(xmlDoc, models, modelName);
        let columns = result.columns
        for (let i = 0; i < columns.length; i++) {
            let column = columns[i];
            if (column.type === "widget") {
                let widgetInfo = {
                    ...column,
                }
                delete widgetInfo.props;
                delete widgetInfo.type;
                delete widgetInfo.id;
                column.props = {
                    ...column.props || {},
                    widgetInfo: widgetInfo,
                }
            }
        }
        return result;
    }
});
