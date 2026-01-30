using { db } from '../db/schema';

service MyService {
    @odata.draft.enabled
    entity Customer as projection on db.Customer;
    entity CustomerAudit as projection on db.CustomerAudit;
    entity AuditHistory as projection on db.AuditHistory;
    function AuditValuesGeneric(
        ID    : String,
        field : String
    ) returns array of {
        value     : String;
        CREATEDAT : Timestamp;
    };
    // function AuditValues(ID : String) returns array of {
    //         phone     : String;
    //         createdAt : Timestamp;
    //     };
    // function AuditValuesName(ID : String) returns array of {
    //         name     : String;
    //         createdAt : Timestamp;
    //     };
}

service orderService {

    entity Customer as projection on db.Customer;
    entity Orders as projection on db.Orders;
    entity Payment as projection on db.Payment;
    
}