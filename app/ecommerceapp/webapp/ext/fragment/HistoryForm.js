sap.ui.define([
    "sap/m/MessageToast"
], function (MessageToast) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oEvent the event object provided by the event provider.
         */
        onPress: function (oEvent) {
            // MessageToast.show("Custom handler invoked.");
        },
        onShowHistory: async function (oEvent) {
            debugger
            const oButton = oEvent.getSource();

            // 🔹 Read values dynamically from XML
            const sField = oButton.data("field");          // PHONE / NAME
            const sFunction = oButton.data("function");    // AuditValues / AuditValuesName
            const sTitle = oButton.data("title");          // Dialog title

            const ID = sap.ui.core.Element.getElementById("__title3").getText();
            const oModel = sap.ui.core.Element
                .getElementById(
                    "ecommerceapp::CustomerObjectPage--fe::ObjectPageDynamicHeaderTitle-_actionsToolbar"
                )
                .getModel();

            const oFunc = oModel.bindContext(`/AuditValuesGeneric(...)`);
            oFunc.setParameter("ID", ID);
            oFunc.setParameter("field", sField); // PHONE / NAME
            await oFunc.execute();

            const oResult = oFunc.getBoundContext().getObject();
            const aData = oResult?.value || [];
                debugger
            if (!aData.length) {
                sap.m.MessageToast.show(`No ${sField} history found`);
                return;
            }

            const oHistoryModel = new sap.ui.model.json.JSONModel({
                history: aData
            });

            // Create dialog once
            if (!this._oHistoryDialog) {
                this._oHistoryDialog = new sap.m.Dialog({
                    contentWidth: "450px",
                    contentHeight: "300px",
                    draggable: true,
                    resizable: true,
                    endButton: new sap.m.Button({
                        text: "Close",
                        press: () => this._oHistoryDialog.close()
                    })
                });

                this.getView().addDependent(this._oHistoryDialog);
            }

            this._oHistoryDialog.setTitle(sTitle);
            this._oHistoryDialog.removeAllContent();

            this._oHistoryDialog.addContent(
                new sap.m.Table({
                    columns: [
                        new sap.m.Column({
                            header: new sap.m.Text({ text: sField })
                        }),
                        new sap.m.Column({
                            header: new sap.m.Text({ text: "Created At" })
                        })
                    ],
                    items: {
                        path: "/history",
                        template: new sap.m.ColumnListItem({
                            cells: [
                                 new sap.m.Text({ text: "{VALUE}" }),
                                new sap.m.Text({
                                    text: {
                                        path: "CREATEDAT",
                                        formatter: sDate =>
                                            new Date(sDate).toLocaleString()
                                    }
                                })
                            ]
                        })
                    }
                })
            );
            debugger
            this._oHistoryDialog.setModel(oHistoryModel);
            this._oHistoryDialog.open();
        },
        // onShowHistoryphone: async function (oEvent) {
        //     const sField = oEvent.getSource().data("field");
        //     //  MessageToast.show("Custom handler invoked.");
        //     const ID = sap.ui.core.Element.getElementById("__title3").getText()
        //     const oModel = sap.ui.core.Element.getElementById("ecommerceapp::CustomerObjectPage--fe::ObjectPageDynamicHeaderTitle-_actionsToolbar").getModel();
        //     const oFunc = oModel.bindContext(`/AuditValues(...)`)
        //     oFunc.setParameter("ID", ID)
        //     await oFunc.execute();
        //     const oResult = oFunc.getBoundContext().getObject();
        //     console.log("Audit Values:", oResult);

        //     // ✅ extract backend data correctly
        //     const aData = oResult?.value || [];

        //     if (!aData.length) {
        //         sap.m.MessageToast.show("No phone history found");

        //     }

        //     // -------------------------------
        //     // Create JSON model for dialog
        //     // -------------------------------
        //     const oHistoryModel = new sap.ui.model.json.JSONModel({
        //         history: aData
        //     });

        //     // -------------------------------
        //     // Create Dialog (lazy)
        //     // -------------------------------
        //     if (!this._oHistoryDialog) {

        //         this._oHistoryDialog = new sap.m.Dialog({
        //             title: "Phone History",
        //             contentWidth: "450px",
        //             contentHeight: "300px",
        //             draggable: true,
        //             resizable: true,

        //             content: [
        //                 new sap.m.Table({
        //                     columns: [
        //                         new sap.m.Column({
        //                             header: new sap.m.Text({ text: "Phone Number" })
        //                         }),
        //                         new sap.m.Column({
        //                             header: new sap.m.Text({ text: "Created At" })
        //                         })
        //                     ],

        //                     items: {
        //                         path: "/history",
        //                         template: new sap.m.ColumnListItem({
        //                             cells: [
        //                                 new sap.m.Text({ text: "{PHONE}" }),
        //                                 new sap.m.Text({
        //                                     text: {
        //                                         path: "CREATEDAT",
        //                                         formatter: function (sDate) {
        //                                             return new Date(sDate).toLocaleString();
        //                                         }
        //                                     }
        //                                 })
        //                             ]
        //                         })
        //                     }
        //                 })
        //             ],

        //             endButton: new sap.m.Button({
        //                 text: "Close",
        //                 press: function () {
        //                     this._oHistoryDialog.close();
        //                 }.bind(this)
        //             })
        //         });

        //         this.getView().addDependent(this._oHistoryDialog);
        //     }

        //     // -------------------------------
        //     // Set model & open dialog
        //     // -------------------------------
        //     this._oHistoryDialog.setModel(oHistoryModel);
        //     this._oHistoryDialog.open();
        // },
        // onShowHistoryName: async function (oEvent) {
        //     debugger
        //     const sField = oEvent.getSource().data("field");
        //     //  MessageToast.show("Custom handler invoked.");
        //     const ID = sap.ui.core.Element.getElementById("__title3").getText()
        //     const oModel = sap.ui.core.Element.getElementById("ecommerceapp::CustomerObjectPage--fe::ObjectPageDynamicHeaderTitle-_actionsToolbar").getModel();
        //     const oFunc = oModel.bindContext(`/AuditValuesName(...)`)
        //     oFunc.setParameter("ID", ID)
        //     await oFunc.execute();
        //     const oResult = oFunc.getBoundContext().getObject();
        //     console.log("Audit Values:", oResult);
        //     debugger
        //     // ✅ extract backend data correctly
        //     const aData = oResult?.value || [];

        //     if (!aData.length) {
        //         sap.m.MessageToast.show("No NAME history found");

        //     }

        //     // -------------------------------
        //     // Create JSON model for dialog
        //     // -------------------------------
        //     const oHistoryModel = new sap.ui.model.json.JSONModel({
        //         history: aData
        //     });

        //     // -------------------------------
        //     // Create Dialog (lazy)
        //     // -------------------------------
        //     if (!this._oHistoryDialog) {

        //         this._oHistoryDialog = new sap.m.Dialog({
        //             title: "NAME History",
        //             contentWidth: "450px",
        //             contentHeight: "300px",
        //             draggable: true,
        //             resizable: true,

        //             content: [
        //                 new sap.m.Table({
        //                     columns: [
        //                         new sap.m.Column({
        //                             header: new sap.m.Text({ text: "NAME" })
        //                         }),
        //                         new sap.m.Column({
        //                             header: new sap.m.Text({ text: "Created At" })
        //                         })
        //                     ],

        //                     items: {
        //                         path: "/history",
        //                         template: new sap.m.ColumnListItem({
        //                             cells: [
        //                                 new sap.m.Text({ text: "{NAME}" }),
        //                                 new sap.m.Text({
        //                                     text: {
        //                                         path: "CREATEDAT",
        //                                         formatter: function (sDate) {
        //                                             return new Date(sDate).toLocaleString();
        //                                         }
        //                                     }
        //                                 })
        //                             ]
        //                         })
        //                     }
        //                 })
        //             ],

        //             endButton: new sap.m.Button({
        //                 text: "Close",
        //                 press: function () {
        //                     this._oHistoryDialog.close();
        //                 }.bind(this)
        //             })
        //         });

        //         this.getView().addDependent(this._oHistoryDialog);
        //     }

        //     // -------------------------------
        //     // Set model & open dialog
        //     // -------------------------------
        //     this._oHistoryDialog.setModel(oHistoryModel);
        //     this._oHistoryDialog.open();
        // }
    };
});
