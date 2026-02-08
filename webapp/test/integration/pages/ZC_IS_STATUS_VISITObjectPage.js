sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'br.com.gamma.zuiisstatusvisit',
            componentId: 'ZC_IS_STATUS_VISITObjectPage',
            contextPath: '/ZC_IS_STATUS_VISIT'
        },
        CustomPageDefinitions
    );
});