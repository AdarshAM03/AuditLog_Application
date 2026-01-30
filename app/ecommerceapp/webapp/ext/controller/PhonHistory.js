sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
        Historyphone: async function(oContext, aSelectedContexts) {
            debugger
            MessageToast.show("Custom handler invoked.");
            const ID  = sap.ui.core.Element.getElementById("__title3").getText()
            const oModel = sap.ui.core.Element.getElementById("ecommerceapp::CustomerObjectPage--fe::ObjectPageDynamicHeaderTitle-_actionsToolbar").getModel();
            const oFunc = oModel.bindContext(`/AuditValues(...)`)
            oFunc.setParameter("ID",ID)
            await oFunc.execute();

        }
    };
});
