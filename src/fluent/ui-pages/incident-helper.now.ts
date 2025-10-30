import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import incidentHelperPage from '../../client/index.html';

export const incident_helper_page = UiPage({
  $id: Now.ID['incident-helper-page'], 
  endpoint: 'x_1599224_incident_helper.do',
  description: 'Incident Helper Application - Login, report incidents, access knowledge articles, view dashboards with dark mode and profile management',
  category: 'general',
  html: incidentHelperPage,
  direct: true
});