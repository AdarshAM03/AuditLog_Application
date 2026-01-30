const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { Customer, CustomerAudit, AuditHistory } = this.entities

    this.on("AuditValuesGeneric", async (req) => {

        const { ID, field } = req.data;
    const db = await cds.connect.to("db");

    // 🔐 whitelist (MANDATORY)
    const allowedFields = ["name", "phone", "email", "address"];
    if (!allowedFields.includes(field)) {
        req.reject(400, "Invalid field requested");
    }

    const query = `
        SELECT
            "VALUUE" AS VALUE,
            "CREATEDAT"
        FROM "ECOMMERSAPP_HDI_ECOMMERSAPP_DB_DEPLOYER_1"."DB_AUDITHISTORY"
        WHERE "CID" = ?
          AND "FIELDNAME" = ?
          AND "VALUUE" IS NOT NULL
        ORDER BY "CREATEDAT" DESC
    `;

    return await db.run(query, [ID, field]);

//         const { ID, field } = req.data;
//         const db = await cds.connect.to("db");

//         const allowedFields = ["PHONE", "NAME", "EMAIL", "ADDRESS"];
//         if (!allowedFields.includes(field)) {
//             req.reject(400, "Invalid field requested");
//         }

//         const query = `
//     SELECT
//         "${field}" AS value,
//         "CREATEDAT"
//     FROM (
//         SELECT
//             "${field}",
//             "CREATEDAT",
//             ROW_NUMBER() OVER (
//                 PARTITION BY "${field}"
//                 ORDER BY "CREATEDAT" DESC
//             ) AS RN
//         FROM "ECOMMERSAPP_HDI_ECOMMERSAPP_DB_DEPLOYER_1"."DB_CUSTOMERAUDIT"
//         WHERE "CID" = ?
//           AND "${field}" IS NOT NULL
//     )
//     WHERE RN = 1
// `;

//         return await db.run(query, [ID]);
    });



    // this.on("AuditValues", async (req) => {
    //     debugger
    //     const { ID } = req.data;   // customer id from request
    //     const db = await cds.connect.to('db');

    //     const query = `
    //         SELECT
    //             "PHONE",
    //             "CREATEDAT"
    //         FROM (
    //             SELECT
    //                 "PHONE",
    //                 "CREATEDAT",
    //                 ROW_NUMBER() OVER (
    //                     PARTITION BY "PHONE"
    //                     ORDER BY "CREATEDAT" DESC
    //                 ) AS RN
    //             FROM "ECOMMERSAPP_HDI_ECOMMERSAPP_DB_DEPLOYER_1"."DB_CUSTOMERAUDIT"
    //             WHERE "CID" = ?
    //         )
    //         WHERE RN = 1
    //     `;

    //     const result = await db.run(query, [ID]);
    //     console.log(result)
    //     debugger
    //     return result;

    // });
    // this.on("AuditValuesName", async (req) => {
    //     debugger
    //     const { ID } = req.data;   // customer id from request
    //     const db = await cds.connect.to('db');

    //     const query = `
    //         SELECT
    //             "NAME",
    //             "CREATEDAT"
    //         FROM (
    //             SELECT
    //                 "NAME",
    //                 "CREATEDAT",
    //                 ROW_NUMBER() OVER (
    //                     PARTITION BY "NAME"
    //                     ORDER BY "CREATEDAT" DESC
    //                 ) AS RN
    //             FROM "ECOMMERSAPP_HDI_ECOMMERSAPP_DB_DEPLOYER_1"."DB_CUSTOMERAUDIT"
    //             WHERE "CID" = ?
    //         )
    //         WHERE RN = 1
    //     `;

    //     const result = await db.run(query, [ID]);
    //     console.log(result)
    //     debugger
    //     return result;

    // });
    this.before("UPDATE", Customer, async (req) => {
        if (!req.data.ID) return;

        const customer = await SELECT.one
            .from(Customer)
            .where({ ID: req.data.ID });

        req.context.oldCustomer = customer;
    });

    // AFTER UPDATE → insert audit record
    this.after("UPDATE", Customer, async (data, req) => {
        const oldCustomer = req.context.oldCustomer;
        if (!oldCustomer) return;

        await INSERT.into(CustomerAudit).entries({
            cID: oldCustomer.ID,
            name: oldCustomer.name,
            phone: oldCustomer.phone,
            email: oldCustomer.email,
            address: oldCustomer.address
        });

         const newData = data;

    if (oldCustomer.name !== newData.name) {
        await INSERT.into(AuditHistory).entries({
            cID: oldCustomer.ID,
            fieldName: "name",
            valuue: oldCustomer.name
        });
    }

    if (oldCustomer.email !== newData.email) {
        await INSERT.into(AuditHistory).entries({
            cID: oldCustomer.ID,
            fieldName: "email",
            valuue: oldCustomer.email
        });
    }

    if (oldCustomer.phone !== newData.phone) {
        await INSERT.into(AuditHistory).entries({
            cID: oldCustomer.ID,
            fieldName: "phone",
            valuue: oldCustomer.phone
        });
    }

    if (oldCustomer.address !== newData.address) {
        await INSERT.into(AuditHistory).entries({
            cID: oldCustomer.ID,
            fieldName: "address",
            valuue: oldCustomer.address
        });
    }

    console.log("Changed field audit inserted ✅");
        
       // console.log("Audit insertion successful ✅");
    });
});
