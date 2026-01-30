sap.ui.define(['sap/ui/core/mvc/ControllerExtension'], function (ControllerExtension) {
	'use strict';

	return ControllerExtension.extend('ecommerceapp.ext.controller.CustomerObj', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
			 * Called when a controller is instantiated and its View controls (if available) are already created.
			 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
			 * @memberOf ecommerceapp.ext.controller.CustomerObj
			 */
			onInit: function () {
				debugger
				// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
				var oModel = this.base.getExtensionAPI().getModel();
				sap.ui.core.Element.getElementById("ecommerceapp::CustomerObjectPage--fe::CustomAction::History").setIcon("sap-icon://work-history")
			},
			editFlow: {
				onBeforeEdit: async function (oContext) {
					debugger
					const oCustomer = sap.ui.core.Element.getElementById("ecommerceapp::CustomerObjectPage--fe::Form::GeneratedFacet1::Content").getBindingContext().getObject()
					console.log(oCustomer)
				},
				onAfterEdit: async function (oContext) {
					debugger
					const oCustomer = sap.ui.core.Element.getElementById("ecommerceapp::CustomerObjectPage--fe::Form::GeneratedFacet1::Content").getBindingContext().getObject()
					console.log(oCustomer)
					const oModel = sap.ui.core.Element.getElementById("ecommerceapp::CustomerObjectPage--fe::Form::GeneratedFacet1::Content").getModel();
					const oFunction = oModel.bindContext(`/AuditValues(...)`)
					oFunction.setParameter("ID", oCustomer.ID)
					oFunction.setParameter("name", oCustomer.name)
					oFunction.setParameter("phone", oCustomer.phone)
					oFunction.setParameter("email", oCustomer.email)
					oFunction.setParameter("address", oCustomer.address)
					
					await oFunction.execute()
				}
			},
		}
	});
});
