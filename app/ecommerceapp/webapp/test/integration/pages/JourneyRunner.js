sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ecommerceapp/test/integration/pages/CustomerList",
	"ecommerceapp/test/integration/pages/CustomerObjectPage"
], function (JourneyRunner, CustomerList, CustomerObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ecommerceapp') + '/test/flp.html#app-preview',
        pages: {
			onTheCustomerList: CustomerList,
			onTheCustomerObjectPage: CustomerObjectPage
        },
        async: true
    });

    return runner;
});

