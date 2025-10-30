import '@servicenow/sdk/global';
import { BusinessRule } from '@servicenow/sdk/core';

// Business Rule to track SLA breaches
BusinessRule({
  $id: Now.ID['sla-breach-tracker'],
  name: 'SLA Breach Tracker',
  table: 'incident',
  when: 'before',
  action: ['insert', 'update'],
  active: true,
  order: 100,
  script: Now.include('../../server/sla-breach-tracker.js')
});

// Business Rule to auto-assign incidents to agents
BusinessRule({
  $id: Now.ID['incident-auto-assignment'],
  name: 'Incident Auto Assignment',
  table: 'incident',
  when: 'before',
  action: ['insert'],
  active: true,
  order: 200,
  script: Now.include('../../server/incident-auto-assignment.js')
});

// Business Rule to calculate agent ratings from surveys
BusinessRule({
  $id: Now.ID['agent-rating-calculator'],
  name: 'Agent Rating Calculator',
  table: 'asmt_assessment_instance',
  when: 'after',
  action: ['insert', 'update'],
  active: true,
  order: 300,
  condition: 'state=complete',
  script: Now.include('../../server/agent-rating-calculator.js')
});