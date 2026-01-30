sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("orderproject.controller.View1", {
        onInit() {
            // Selected Customer
            this.getView().setModel(new sap.ui.model.json.JSONModel({
                ID: "",
                name: "",
                phone: "",
                email: "",
                address: ""
            }), "selectedCustomer");

            var randomDigits = Math.floor(100000 + Math.random() * 900000);

            // Order Data
            this.getView().setModel(new sap.ui.model.json.JSONModel({
                oID: `O${randomDigits}`,
                date: null,
                amount: ""
            }), "orderData");

            // Payment Data
            this.getView().setModel(new sap.ui.model.json.JSONModel({
                paymentDate: null,
                paymentMethod: "",
                amount: ""
            }), "paymentData");
            sap.ui.core.Element.getElementById("container-orderproject---View1--stepOrder-nextButton").setIcon("sap-icon://payment-approval").setText("Proceed to Payment")
            // Wizard control
            var oWizard = this.byId("customerWizard");
            oWizard.invalidateStep(this.byId("stepCustomer"));
            oWizard.invalidateStep(this.byId("stepOrder"));
            oWizard.invalidateStep(this.byId("stepPayment")); 
            sap.ui.core.Element.getElementById("container-orderproject---View1--stepCustomer-nextButton").setIcon("sap-icon://cart-approval")
        },
        onCustomerSelectionChange: function (oEvent) {

            var oItem = oEvent.getParameter("listItem");
            if (!oItem) return;

            var oCustomer = oItem.getBindingContext().getObject();

            // Store FULL customer details
            this.getView().getModel("selectedCustomer").setData({
                ID: oCustomer.ID,
                name: oCustomer.name,
                phone: oCustomer.phone,
                email: oCustomer.email,
                address: oCustomer.address
            });

            this.byId("customerWizard").validateStep(this.byId("stepCustomer"));
        },
        onOpenCreateDialog: function () {
            var oView = this.getView();
            var that = this;

            if (!this._oCreateDialog) {

                this._oCreateDialog = new sap.m.Dialog({
                    title: "Create Record",
                    contentWidth: "400px",

                    content: [
                        new sap.m.Label({ text: "Customer ID", required: true }),
                        new sap.m.Input({
                            id: oView.createId("keyIdInput"),
                            editable: false
                        }),

                        new sap.m.Label({ text: "Name", required: true }),
                        new sap.m.Input({ id: oView.createId("nameInput") }),

                        new sap.m.Label({ text: "Phone", required: true }),
                        new sap.m.Input({
                            id: oView.createId("phoneInput"),
                            type: sap.m.InputType.Tel,
                            maxLength: 10
                        }),

                        new sap.m.Label({ text: "Email", required: true }),
                        new sap.m.Input({
                            id: oView.createId("emailInput"),
                            type: sap.m.InputType.Email
                        }),

                        new sap.m.Label({ text: "Address", required: true }),
                        new sap.m.TextArea({
                            id: oView.createId("addressInput"),
                            rows: 3
                        })
                    ],

                    beginButton: new sap.m.Button({
                        text: "Create",
                        type: "Emphasized",
                        press: function () {

                            if (!that._validateCreateCustomer()) {
                                sap.m.MessageToast.show("Please fill all mandatory fields correctly");
                                return;
                            }

                            var oModel = oView.getModel();

                            var oData = {
                                ID: oView.byId("keyIdInput").getValue(),
                                name: oView.byId("nameInput").getValue(),
                                phone: oView.byId("phoneInput").getValue(),
                                email: oView.byId("emailInput").getValue(),
                                address: oView.byId("addressInput").getValue()
                            };

                            var oListBinding = oModel.bindList("/Customer");
                            oListBinding.create(oData);

                            oModel.submitBatch("auto")
                                .then(function () {
                                    sap.m.MessageToast.show("Customer created successfully");
                                    // 🔄 Refresh customer table
                                    var oTable = oView.byId("wizardCustomerTable");
                                    var oBinding = oTable.getBinding("items");
                                    oBinding.refresh();
                                    that._oCreateDialog.close();
                                })
                                .catch(function (oError) {
                                    sap.m.MessageBox.error("Failed to create customer");
                                    console.error(oError);
                                });
                        }
                    }),

                    endButton: new sap.m.Button({
                        text: "Discard",
                        press: function () {
                            that._oCreateDialog.close();
                        }
                    }),

                    afterClose: function () {
                        ["keyIdInput", "nameInput", "phoneInput", "emailInput", "addressInput"]
                            .forEach(function (sId) {
                                var oControl = oView.byId(sId);
                                oControl.setValue("");
                                oControl.setValueState("None");
                            });
                    }
                });

                oView.addDependent(this._oCreateDialog);
            }

            // 🔥 Generate NEW ID every time dialog opens
            var randomDigits = Math.floor(100000 + Math.random() * 900000);
            oView.byId("keyIdInput").setValue("C" + randomDigits);

            this._oCreateDialog.open();
        },
        onOrderFieldChange: function () {
    var oView = this.getView();
    var oWizard = this.byId("customerWizard");

    var oOrderData = oView.getModel("orderData").getData();

    // Check mandatory fields
    if (oOrderData.date && oOrderData.amount) {
        oWizard.validateStep(this.byId("stepOrder"));
    } else {
        oWizard.invalidateStep(this.byId("stepOrder"));
    }
},onPaymentFieldChange: function () {
    var oView = this.getView();
    var oWizard = this.byId("customerWizard");

    var oPaymentData = oView.getModel("paymentData").getData();

    // Mandatory fields check
    if (oPaymentData.paymentDate && oPaymentData.paymentMethod) {
        oWizard.validateStep(this.byId("stepPayment"));
    } else {
        oWizard.invalidateStep(this.byId("stepPayment"));
    }
},
        _validateCreateCustomer: function () {
            var oView = this.getView();
            var bValid = true;

            var aFields = [
                oView.byId("keyIdInput"),
                oView.byId("nameInput"),
                oView.byId("phoneInput"),
                oView.byId("emailInput"),
                oView.byId("addressInput")
            ];

            // Required field check
            aFields.forEach(function (oField) {
                if (!oField.getValue || !oField.getValue().trim()) {
                    oField.setValueState("Error");
                    oField.setValueStateText("This field is required");
                    bValid = false;
                } else {
                    oField.setValueState("None");
                }
            });

            // Email validation
            var sEmail = oView.byId("emailInput").getValue();
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(sEmail)) {
                oView.byId("emailInput").setValueState("Error");
                oView.byId("emailInput").setValueStateText("Enter a valid email");
                bValid = false;
            }

            // Phone validation (10 digits)
            var sPhone = oView.byId("phoneInput").getValue();
            if (!/^\d{10}$/.test(sPhone)) {
                oView.byId("phoneInput").setValueState("Error");
                oView.byId("phoneInput").setValueStateText("Enter a valid 10-digit phone number");
                bValid = false;
            }

            return bValid;
        },
        onSubmit: function () {
            debugger
            var oView = this.getView();
            var oModel = oView.getModel(); // OData V4 model

            // Get local model data
            var oCustomer = oView.getModel("selectedCustomer").getData();
            var oOrder = oView.getModel("orderData").getData();
            var oPayment = oView.getModel("paymentData").getData();

            // -------------------------
            // Prepare payloads
            // -------------------------

            var oOrderPayload = {
                oID: oOrder.oID,
                cID: oCustomer.ID,
                date: oOrder.date,
                amount: oOrder.amount
            };

            var oPaymentPayload = {
                oID: oOrder.oID,
                paymentDate: oPayment.paymentDate,
                paymentMethod: oPayment.paymentMethod,
                amount: oOrder.amount
            };

            // -------------------------
            // Create Order
            // -------------------------

            var oOrderBinding = oModel.bindList("/Orders");
            oOrderBinding.create(oOrderPayload);

            // -------------------------
            // Create Payment
            // -------------------------

            var oPaymentBinding = oModel.bindList("/Payment");
            oPaymentBinding.create(oPaymentPayload);

            // -------------------------
            // Submit Batch
            // -------------------------

            oModel.submitBatch("auto")
                .then(function () {
                    sap.m.MessageToast.show("Order and Payment created successfully");
                    this._resetWizard();
                }.bind(this))
                .catch(function (oError) {
                    sap.m.MessageBox.error("Failed to submit order/payment");
                    console.error(oError);
                });
        },
        onCancelWizard: function () {

            var oView = this.getView();
            var oWizard = this.byId("customerWizard");

            // Generate new Order ID
            var randomDigits = Math.floor(100000 + Math.random() * 900000);

            // Reset Selected Customer
            oView.getModel("selectedCustomer").setData({
                ID: "",
                name: "",
                phone: "",
                email: "",
                address: ""
            });

            // Reset Order Data
            oView.getModel("orderData").setData({
                oID: `O${randomDigits}`,
                date: null,
                amount: ""
            });

            // Reset Payment Data
            oView.getModel("paymentData").setData({
                paymentDate: null,
                paymentMethod: "",
                amount: ""
            });

            // Reset Wizard
            oWizard.discardProgress(oWizard.getSteps()[0]);
            oWizard.goToStep(this.byId("stepCustomer"));

            sap.m.MessageToast.show("Order process cancelled");
        }

    });
});