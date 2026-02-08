sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"br/com/gamma/zuiisstatusvisit/test/integration/pages/ZC_IS_STATUS_VISITList",
	"br/com/gamma/zuiisstatusvisit/test/integration/pages/ZC_IS_STATUS_VISITObjectPage"
], function (JourneyRunner, ZC_IS_STATUS_VISITList, ZC_IS_STATUS_VISITObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('br/com/gamma/zuiisstatusvisit') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_IS_STATUS_VISITList: ZC_IS_STATUS_VISITList,
			onTheZC_IS_STATUS_VISITObjectPage: ZC_IS_STATUS_VISITObjectPage
        },
        async: true
    });

    return runner;
});

