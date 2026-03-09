sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"riskmanagementdevspace/risks/test/integration/pages/RisksList",
	"riskmanagementdevspace/risks/test/integration/pages/RisksObjectPage"
], function (JourneyRunner, RisksList, RisksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('riskmanagementdevspace/risks') + '/test/flpSandbox.html#riskmanagementdevspacerisks-tile',
        pages: {
			onTheRisksList: RisksList,
			onTheRisksObjectPage: RisksObjectPage
        },
        async: true
    });

    return runner;
});

