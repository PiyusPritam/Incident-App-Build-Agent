import '@servicenow/sdk/global';
import { Table, StringColumn, DateTimeColumn, DecimalColumn, IntegerColumn, ReferenceColumn } from '@servicenow/sdk/core';

// Agent Rating Table
export const x_1599224_incident_agent_rating = Table({
    name: 'x_1599224_incident_agent_rating',
    label: 'Agent Rating',
    schema: {
        x_1599224_incident_agent: ReferenceColumn({
            label: 'Agent',
            reference: 'sys_user',
            mandatory: true
        }),
        x_1599224_incident_average_rating: DecimalColumn({
            label: 'Average Rating',
            precision: 3,
            scale: 2
        }),
        x_1599224_incident_total_rating: DecimalColumn({
            label: 'Total Rating Points',
            precision: 10,
            scale: 2
        }),
        x_1599224_incident_rating_count: IntegerColumn({
            label: 'Number of Ratings'
        }),
        x_1599224_incident_last_survey_date: DateTimeColumn({
            label: 'Last Survey Date'
        }),
        x_1599224_incident_monthly_rating: DecimalColumn({
            label: 'This Month Rating',
            precision: 3,
            scale: 2
        }),
        x_1599224_incident_monthly_count: IntegerColumn({
            label: 'This Month Survey Count'
        })
    }
});

// SLA Tracking Table
export const x_1599224_incident_sla_tracking = Table({
    name: 'x_1599224_incident_sla_tracking',
    label: 'SLA Tracking',
    schema: {
        x_1599224_incident_incident: ReferenceColumn({
            label: 'Incident',
            reference: 'incident',
            mandatory: true
        }),
        x_1599224_incident_sla_due_date: DateTimeColumn({
            label: 'SLA Due Date'
        }),
        x_1599224_incident_sla_status: StringColumn({
            label: 'SLA Status',
            choices: {
                on_track: { label: 'On Track', sequence: 0 },
                approaching: { label: 'Approaching', sequence: 1 },
                breached: { label: 'Breached', sequence: 2 },
                met: { label: 'Met', sequence: 3 }
            },
            defaultValue: 'on_track'
        }),
        x_1599224_incident_breach_time: StringColumn({
            label: 'Breach Duration'
        }),
        x_1599224_incident_assigned_agent: ReferenceColumn({
            label: 'Assigned Agent',
            reference: 'sys_user'
        }),
        x_1599224_incident_priority: StringColumn({
            label: 'Priority',
            choices: {
                '1': { label: 'Critical', sequence: 0 },
                '2': { label: 'High', sequence: 1 },
                '3': { label: 'Medium', sequence: 2 },
                '4': { label: 'Low', sequence: 3 }
            }
        })
    }
});

// Team Performance Table
export const x_1599224_incident_team_performance = Table({
    name: 'x_1599224_incident_team_performance',
    label: 'Team Performance',
    schema: {
        x_1599224_incident_team: ReferenceColumn({
            label: 'Team',
            reference: 'sys_user_group',
            mandatory: true
        }),
        x_1599224_incident_month_year: StringColumn({
            label: 'Month/Year',
            maxLength: 10
        }),
        x_1599224_incident_total_incidents: IntegerColumn({
            label: 'Total Incidents'
        }),
        x_1599224_incident_resolved_incidents: IntegerColumn({
            label: 'Resolved Incidents'
        }),
        x_1599224_incident_breached_sla_count: IntegerColumn({
            label: 'SLA Breaches'
        }),
        x_1599224_incident_average_resolution_time: DecimalColumn({
            label: 'Avg Resolution Time (Hours)',
            precision: 5,
            scale: 2
        }),
        x_1599224_incident_team_rating: DecimalColumn({
            label: 'Team Average Rating',
            precision: 3,
            scale: 2
        }),
        x_1599224_incident_customer_satisfaction: DecimalColumn({
            label: 'Customer Satisfaction %',
            precision: 3,
            scale: 2
        })
    }
});