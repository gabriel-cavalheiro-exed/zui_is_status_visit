sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'br.com.gamma.zuiisstatusvisit',
            componentId: 'ZC_IS_STATUS_VISITList',
            contextPath: '/ZC_IS_STATUS_VISIT'
        },
        CustomPageDefinitions
    );
});