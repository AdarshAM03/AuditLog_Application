sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Table",
    "sap/m/Column",
    "sap/m/ColumnListItem",
    "sap/m/Text",
    "sap/m/Button",
    "sap/m/SearchField",
    "sap/m/Toolbar",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (
    Dialog,
    Table,
    Column,
    ColumnListItem,
    Text,
    Button,
    SearchField,
    Toolbar,
    JSONModel,
    Filter,
    FilterOperator
) {
    "use strict";

    let oDialog, oTable, oTemplate;

    return {
        History: function (oContext, aSelectedContexts) {

            const oCtx = oContext;
            if (!oCtx) return;

            const sCustomerId = oCtx.getProperty("ID");

            // 🔍 Search Field
            const oSearchField = new SearchField({
                width: "100%",
                placeholder: "Search by Name, Email, Phone or Address",
                liveChange: function (oEvent) {
                    const sQuery = oEvent.getParameter("newValue");
                    const aFilters = [];

                    if (sQuery) {
                        aFilters.push(
                            new Filter({
                                filters: [
                                    new Filter("name", FilterOperator.Contains, sQuery),
                                    new Filter("email", FilterOperator.Contains, sQuery),
                                    new Filter("phone", FilterOperator.Contains, sQuery),
                                    new Filter("address", FilterOperator.Contains, sQuery)
                                ],
                                and: false
                            })
                        );
                    }

                    const oBinding = oTable.getBinding("items");
                    if (oBinding) {
                        oBinding.filter(aFilters);
                    }
                }
            });

            // 🪟 Create Dialog (once)
            if (!oDialog) {
                oDialog = new Dialog({
                    title: "Customer Audit History",
                    contentWidth: "75%",
                    resizable: true,
                    draggable: true,
                    endButton: new Button({
                        text: "Close",
                        press: function () {
                            oDialog.close();
                        }
                    })
                });

                // 📋 Table with Toolbar
                oTable = new Table({
                    growing: true,
                    growingScrollToLoad: true,
                    noDataText: "No history found for this customer",
                    headerToolbar: new Toolbar({
                        content: [oSearchField]
                    })
                });

                // ➕ Columns
                oTable.addColumn(new Column({ header: new Text({ text: "Name" }) }));
                oTable.addColumn(new Column({ header: new Text({ text: "Phone" }) }));
                oTable.addColumn(new Column({ header: new Text({ text: "Email" }) }));
                oTable.addColumn(new Column({ header: new Text({ text: "Address" }) }));
                oTable.addColumn(new Column({ header: new Text({ text: "Edited On" }) }));

                // 🧩 Row Template
                oTemplate = new ColumnListItem({
                    cells: [
                        new Text({ text: "{name}" }),
                        new Text({ text: "{phone}" }),
                        new Text({ text: "{email}" }),
                        new Text({ text: "{address}" }),
                        new Text({ text: "{createdAtFormatted}" })
                    ]
                });

                oDialog.addContent(oTable);
            }

            // 🔄 Load Data
            $.ajax({
                url: "/odata/v4/my/CustomerAudit?$filter=cID eq '" + sCustomerId + "'",
                type: "GET",
                contentType: "application/json",
                success: function (data) {

                    const oCustomerData = data.value || [];

                    // 🔃 Sort by date (latest first)
                    oCustomerData.sort(function (a, b) {
                        return new Date(b.createdAt) - new Date(a.createdAt);
                    });

                    // 🕒 Format Date → YYYY/MM/DD HH:mm:ss
                    oCustomerData.forEach(record => {
                        const dt = new Date(record.createdAt);

                        const year = dt.getFullYear();
                        const month = String(dt.getMonth() + 1).padStart(2, "0");
                        const day = String(dt.getDate()).padStart(2, "0");
                        const hours = String(dt.getHours()).padStart(2, "0");
                        const minutes = String(dt.getMinutes()).padStart(2, "0");
                        const seconds = String(dt.getSeconds()).padStart(2, "0");

                        record.createdAtFormatted =
                            `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
                    });

                    const oModel = new JSONModel({ records: oCustomerData });
                    oTable.setModel(oModel);

                    oTable.bindItems({
                        path: "/records",
                        template: oTemplate
                    });
                },
                error: function (err) {
                    console.error("Error fetching customer audit:", err);
                }
            });

            oDialog.open();
        }
    };
});
