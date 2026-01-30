namespace db;
using { cuid,managed } from '@sap/cds/common';

entity Customer {
   key ID : String;
    name : String;
    phone : String;
    email : String;
    address : String;
    customerTocustomerAudit : Composition of many CustomerAudit on customerTocustomerAudit.customerAuditTocustomer=$self;
    customerToorders : Composition of many Orders on customerToorders.ordersTocustomer = $self;
    customerTOAuditHistory : Composition of many AuditHistory on customerTOAuditHistory.AuditHistoryToCustomer=$self;
}

entity CustomerAudit : cuid,managed {
    key cID : String;
    name : String;
    phone : String;
    email : String;
    address : String;
    customerAuditTocustomer : Association to one Customer on customerAuditTocustomer.ID = cID;
}

entity Orders{
    Key oID : String;
    key cID : String;
    date : DateTime;
    amount : Integer;
//    status : String default 'Pending';
    ordersTocustomer : Association to one Customer on ordersTocustomer.ID = cID;
    ordersTopayment : Composition of one Payment on ordersTopayment.paymentToorder = $self;
}

entity Payment : cuid{
    key oID : String;
    paymentDate : DateTime;
    paymentMethod : String;
    amount : Integer;
    paymentToorder : Association to one Orders on paymentToorder.oID = oID;
}

entity AuditHistory : cuid,managed{
key cID : String;
fieldName : String;
valuue : String;
AuditHistoryToCustomer : Association to one Customer on AuditHistoryToCustomer.ID = cID;
}