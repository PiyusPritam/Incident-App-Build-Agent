import { gs } from '@servicenow/glide';

export function incidentAutoAssignment(current, previous) {
    // Auto-assign incidents to available agents based on priority and workload
    if (current.isNewRecord() && !current.getValue('assigned_to')) {
        var priority = current.getValue('priority');
        var category = current.getValue('category');
        
        // Get available agents based on their current workload
        var agentGR = new GlideRecord('sys_user');
        agentGR.addQuery('active', true);
        agentGR.addQuery('roles', 'CONTAINS', 'x_1599224_incident.agent');
        agentGR.query();
        
        var bestAgent = null;
        var lowestWorkload = 999;
        
        while (agentGR.next()) {
            // Count open incidents assigned to this agent
            var incidentCount = new GlideAggregate('incident');
            incidentCount.addQuery('assigned_to', agentGR.getUniqueId());
            incidentCount.addQuery('state', 'NOT IN', '6,7'); // Not resolved or closed
            incidentCount.addAggregate('COUNT');
            incidentCount.query();
            
            var workload = 0;
            if (incidentCount.next()) {
                workload = parseInt(incidentCount.getAggregate('COUNT'));
            }
            
            // Prefer agents with lower workload, prioritize senior agents for critical incidents
            if (workload < lowestWorkload) {
                lowestWorkload = workload;
                bestAgent = agentGR.getUniqueId();
            }
        }
        
        if (bestAgent) {
            current.setValue('assigned_to', bestAgent);
            
            // Set assignment group (IT Support)
            var groupGR = new GlideRecord('sys_user_group');
            groupGR.addQuery('name', 'IT Support');
            groupGR.query();
            if (groupGR.next()) {
                current.setValue('assignment_group', groupGR.getUniqueId());
            }
            
            gs.addInfoMessage('Incident automatically assigned to available agent');
        }
    }
}