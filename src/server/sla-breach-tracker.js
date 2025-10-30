import { gs, GlideDateTime } from '@servicenow/glide';

export function slaBreachTracker(current, previous) {
    // Calculate SLA based on priority
    var slaHours = 24; // Default 24 hours
    
    switch (current.getValue('priority')) {
        case '1': // Critical
            slaHours = 4;
            break;
        case '2': // High
            slaHours = 8;
            break;
        case '3': // Medium
            slaHours = 24;
            break;
        case '4': // Low
            slaHours = 72;
            break;
    }
    
    if (current.isNewRecord()) {
        // Set SLA due date when incident is created
        var createdTime = new GlideDateTime(current.getValue('sys_created_on'));
        var dueTime = new GlideDateTime(createdTime);
        dueTime.addHours(slaHours);
        current.setValue('u_sla_due_date', dueTime.getDisplayValue());
        
        // Set initial SLA status
        current.setValue('u_sla_status', 'on_track');
    } else {
        // Check if incident is resolved
        var currentState = current.getValue('state');
        var previousState = previous ? previous.getValue('state') : '';
        
        if ((currentState == '6' || currentState == '7') && previousState != currentState) {
            // Incident resolved or closed
            var resolvedTime = new GlideDateTime();
            var createdTime = new GlideDateTime(current.getValue('sys_created_on'));
            var slaTime = new GlideDateTime(current.getValue('u_sla_due_date'));
            
            if (resolvedTime.after(slaTime)) {
                current.setValue('u_sla_status', 'breached');
                current.setValue('u_sla_breach_time', resolvedTime.subtract(slaTime));
            } else {
                current.setValue('u_sla_status', 'met');
            }
        } else if (currentState != '6' && currentState != '7') {
            // Check if SLA is approaching or breached for open incidents
            var now = new GlideDateTime();
            var slaTime = new GlideDateTime(current.getValue('u_sla_due_date'));
            var warningTime = new GlideDateTime(slaTime);
            warningTime.subtract(2 * 60 * 60 * 1000); // 2 hours before SLA
            
            if (now.after(slaTime)) {
                current.setValue('u_sla_status', 'breached');
            } else if (now.after(warningTime)) {
                current.setValue('u_sla_status', 'approaching');
            } else {
                current.setValue('u_sla_status', 'on_track');
            }
        }
    }
}