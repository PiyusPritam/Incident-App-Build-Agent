import React, { useState, useEffect } from 'react';
import './Dashboard.css';

export default function Dashboard({ currentUser }) {
  const [dashboardData, setDashboardData] = useState({
    myIncidents: [],
    recentIncidents: [],
    teamIncidents: [],
    slaIncidents: [],
    breachedIncidents: [],
    agentRating: null,
    teamPerformance: null,
    stats: {
      totalIncidents: 0,
      openIncidents: 0,
      resolvedIncidents: 0,
      myIncidents: 0,
      slaBreaches: 0,
      approachingSLA: 0
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState('user');

  useEffect(() => {
    determineUserRole();
    loadDashboardData();
  }, [currentUser]);

  const determineUserRole = () => {
    const userRoles = currentUser.roles || '';
    if (userRoles.includes('x_1599224_incident.admin') || userRoles.includes('admin')) {
      setUserRole('admin');
    } else if (userRoles.includes('x_1599224_incident.agent')) {
      setUserRole('agent');
    } else {
      setUserRole('user');
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const userId = typeof currentUser.sys_id === 'object' ? 
        currentUser.sys_id.value : 
        currentUser.sys_id;

      // Determine user role and load appropriate data
      determineUserRole();
      
      // Load sample data based on role
      loadSampleDataByRole(userId);
      
    } catch (err) {
      console.error('Dashboard error:', err);
      setError('Error loading dashboard data');
      loadSampleDataByRole(userId);
    } finally {
      setLoading(false);
    }
  };

  const loadSampleDataByRole = (userId) => {
    const baseIncidents = [
      {
        sys_id: 'inc001',
        number: 'INC0000001',
        short_description: 'Unable to access email system',
        state: { value: '2', display_value: 'In Progress' },
        priority: { value: '2', display_value: 'High' },
        caller_id: { display_value: 'John Smith' },
        assigned_to: { display_value: 'Sarah Johnson' },
        sys_created_on: '2024-01-15 10:30:00',
        u_sla_status: 'approaching',
        u_sla_due_date: '2024-01-15 18:30:00'
      },
      {
        sys_id: 'inc002',
        number: 'INC0000002',
        short_description: 'Printer not responding in office',
        state: { value: '1', display_value: 'New' },
        priority: { value: '3', display_value: 'Medium' },
        caller_id: { display_value: 'Lisa Wilson' },
        assigned_to: { display_value: 'Mike Davis' },
        sys_created_on: '2024-01-14 14:20:00',
        u_sla_status: 'on_track',
        u_sla_due_date: '2024-01-16 14:20:00'
      },
      {
        sys_id: 'inc003',
        number: 'INC0000003',
        short_description: 'Password reset request',
        state: { value: '6', display_value: 'Resolved' },
        priority: { value: '4', display_value: 'Low' },
        caller_id: { display_value: 'David Wilson' },
        assigned_to: { display_value: 'Emma Brown' },
        sys_created_on: '2024-01-12 09:15:00',
        u_sla_status: 'met',
        u_sla_due_date: '2024-01-15 09:15:00'
      },
      {
        sys_id: 'inc004',
        number: 'INC0000004',
        short_description: 'Network connectivity issues in Building A',
        state: { value: '2', display_value: 'In Progress' },
        priority: { value: '1', display_value: 'Critical' },
        caller_id: { display_value: 'Admin Team' },
        assigned_to: { display_value: 'Sarah Johnson' },
        sys_created_on: '2024-01-15 16:45:00',
        u_sla_status: 'breached',
        u_sla_due_date: '2024-01-15 20:45:00'
      },
      {
        sys_id: 'inc005',
        number: 'INC0000005',
        short_description: 'Software licensing issue',
        state: { value: '3', display_value: 'On Hold' },
        priority: { value: '3', display_value: 'Medium' },
        caller_id: { display_value: 'Emma Brown' },
        assigned_to: { display_value: 'Mike Davis' },
        sys_created_on: '2024-01-15 11:20:00',
        u_sla_status: 'approaching',
        u_sla_due_date: '2024-01-16 11:20:00'
      }
    ];

    let myIncidents, recentIncidents, teamIncidents, stats, agentRating, teamPerformance;

    if (userRole === 'user') {
      // Users see only their incidents
      myIncidents = baseIncidents.filter(inc => 
        inc.caller_id.display_value === 'John Smith' || 
        inc.caller_id.display_value === 'Lisa Wilson'
      );
      recentIncidents = [];
      teamIncidents = [];
      
      stats = {
        totalIncidents: myIncidents.length,
        openIncidents: myIncidents.filter(inc => inc.state.value !== '6' && inc.state.value !== '7').length,
        resolvedIncidents: myIncidents.filter(inc => inc.state.value === '6' || inc.state.value === '7').length,
        myIncidents: myIncidents.length,
        slaBreaches: 0,
        approachingSLA: 0
      };
    } else if (userRole === 'agent') {
      // Agents see their assigned incidents and team incidents
      myIncidents = baseIncidents.filter(inc => 
        inc.assigned_to.display_value === 'Sarah Johnson' || 
        inc.assigned_to.display_value === 'Mike Davis'
      );
      teamIncidents = baseIncidents.filter(inc => 
        inc.assigned_to.display_value === 'Sarah Johnson' || 
        inc.assigned_to.display_value === 'Mike Davis' || 
        inc.assigned_to.display_value === 'Emma Brown'
      );
      recentIncidents = baseIncidents;
      
      stats = {
        totalIncidents: baseIncidents.length,
        openIncidents: baseIncidents.filter(inc => inc.state.value !== '6' && inc.state.value !== '7').length,
        resolvedIncidents: baseIncidents.filter(inc => inc.state.value === '6' || inc.state.value === '7').length,
        myIncidents: myIncidents.length,
        slaBreaches: baseIncidents.filter(inc => inc.u_sla_status === 'breached').length,
        approachingSLA: baseIncidents.filter(inc => inc.u_sla_status === 'approaching').length
      };

      agentRating = {
        average_rating: 4.2,
        rating_count: 15,
        monthly_rating: 4.5,
        monthly_count: 3,
        last_survey_date: '2024-01-14'
      };

      teamPerformance = {
        total_incidents: 23,
        resolved_incidents: 18,
        breached_sla_count: 2,
        average_resolution_time: 6.5,
        team_rating: 4.1,
        customer_satisfaction: 87.5
      };
    } else {
      // Admins see everything
      myIncidents = baseIncidents;
      recentIncidents = baseIncidents;
      teamIncidents = baseIncidents;
      
      stats = {
        totalIncidents: baseIncidents.length * 4,
        openIncidents: baseIncidents.filter(inc => inc.state.value !== '6' && inc.state.value !== '7').length * 3,
        resolvedIncidents: baseIncidents.filter(inc => inc.state.value === '6' || inc.state.value === '7').length * 5,
        myIncidents: 0,
        slaBreaches: baseIncidents.filter(inc => inc.u_sla_status === 'breached').length * 2,
        approachingSLA: baseIncidents.filter(inc => inc.u_sla_status === 'approaching').length * 3
      };

      teamPerformance = {
        total_incidents: 67,
        resolved_incidents: 52,
        breached_sla_count: 4,
        average_resolution_time: 5.8,
        team_rating: 4.3,
        customer_satisfaction: 89.2
      };
    }

    const slaIncidents = baseIncidents.filter(inc => 
      inc.u_sla_status === 'approaching' || inc.u_sla_status === 'breached'
    );
    const breachedIncidents = baseIncidents.filter(inc => inc.u_sla_status === 'breached');

    setDashboardData({
      myIncidents,
      recentIncidents,
      teamIncidents,
      slaIncidents,
      breachedIncidents,
      agentRating,
      teamPerformance,
      stats
    });
    setError('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatRelativeDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return `${Math.floor(diffInHours / 24)} days ago`;
  };

  const renderStatsGrid = () => {
    const baseStats = [
      {
        key: 'totalIncidents',
        label: 'Total Incidents',
        value: dashboardData.stats.totalIncidents,
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h4l2 4h4l2-4h4a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2h-4l-2-4h-4l-2 4z"/>
          </svg>
        ),
        color: 'total',
        change: '+12%'
      },
      {
        key: 'openIncidents',
        label: 'Open Incidents',
        value: dashboardData.stats.openIncidents,
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        ),
        color: 'open',
        change: '-3%'
      },
      {
        key: 'resolvedIncidents',
        label: 'Resolved',
        value: dashboardData.stats.resolvedIncidents,
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        ),
        color: 'resolved',
        change: '+8%'
      }
    ];

    if (userRole === 'user') {
      baseStats.push({
        key: 'myIncidents',
        label: 'My Incidents',
        value: dashboardData.stats.myIncidents,
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        ),
        color: 'user',
        change: '+2'
      });
    } else {
      baseStats.push({
        key: 'slaBreaches',
        label: 'SLA Breaches',
        value: dashboardData.stats.slaBreaches,
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
        ),
        color: 'breach',
        change: '-1'
      });
    }

    return (
      <div className="stats-grid">
        {baseStats.map((stat) => (
          <div key={stat.key} className={`stat-card ${stat.color}`}>
            <div className="stat-header">
              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>
              <div className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {stat.change.startsWith('+') ? (
                    <>
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                      <polyline points="17 6 23 6 23 12"/>
                    </>
                  ) : (
                    <>
                      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
                      <polyline points="17 18 23 18 23 12"/>
                    </>
                  )}
                </svg>
                {stat.change}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    );
  };

  const renderIncidentCard = (incident) => {
    const incidentNumber = typeof incident.number === 'object' ? 
      incident.number.display_value : 
      incident.number;
    const shortDescription = typeof incident.short_description === 'object' ? 
      incident.short_description.display_value : 
      incident.short_description;
    const state = typeof incident.state === 'object' ? 
      incident.state.display_value : 
      incident.state;
    const priority = typeof incident.priority === 'object' ? 
      incident.priority.display_value : 
      incident.priority;
    const caller = typeof incident.caller_id === 'object' ? 
      incident.caller_id.display_value : 
      incident.caller_id || 'System';
    const assignedTo = typeof incident.assigned_to === 'object' ? 
      incident.assigned_to.display_value : 
      incident.assigned_to || 'Unassigned';
    const priorityValue = typeof incident.priority === 'object' ? 
      incident.priority.value : 
      incident.priority;
    const stateValue = typeof incident.state === 'object' ? 
      incident.state.value : 
      incident.state;

    return (
      <div key={incident.sys_id?.value || incident.sys_id} className={`incident-card priority-${priorityValue}`}>
        <div className="incident-header">
          <span className="incident-number">{incidentNumber}</span>
          <div className="incident-badges">
            <span className={`priority-badge priority-${priorityValue}`}>{priority}</span>
            <span className={`state-badge ${stateValue === '1' ? 'new' : stateValue === '2' ? 'in-progress' : stateValue === '6' ? 'resolved' : 'closed'}`}>
              {state}
            </span>
            {incident.u_sla_status && (
              <span className={`sla-badge ${incident.u_sla_status}`}>
                {incident.u_sla_status === 'approaching' ? '⚠️ SLA' : 
                 incident.u_sla_status === 'breached' ? '🚨 BREACH' : 
                 incident.u_sla_status === 'met' ? '✅ MET' : '📊 TRACK'}
              </span>
            )}
          </div>
        </div>
        <h3 className="incident-title">{shortDescription}</h3>
        <div className="incident-meta">
          <div className="incident-assignee">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            {userRole === 'user' ? `Assigned: ${assignedTo}` : `Caller: ${caller}`}
          </div>
          <div className="incident-date">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12,6 12,12 16,14"/>
            </svg>
            {formatRelativeDate(incident.sys_created_on)}
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="modern-spinner"></div>
        <p className="loading-text">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message modern-alert">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" x2="12" y1="8" y2="12"/>
          <line x1="12" x2="12.01" y1="16" y2="16"/>
        </svg>
        {error}
      </div>
    );
  }

  const userName = typeof currentUser.name === 'object' ? 
    currentUser.name.display_value : 
    currentUser.name || 'User';

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <h1>Welcome back, {userName}! 👋</h1>
        <p className="welcome-subtitle">
          {userRole === 'admin' ? 'System Administrator Dashboard - Full Overview' :
           userRole === 'agent' ? 'Agent Dashboard - Team & SLA Management' :
           'User Dashboard - Your Incident Activity'}
        </p>
        <div className="role-badge">
          <span className={`badge-${userRole}`}>
            {userRole === 'admin' ? '👑 Administrator' :
             userRole === 'agent' ? '🛠️ Support Agent' :
             '👤 End User'}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      {renderStatsGrid()}

      {/* Agent/Admin specific metrics */}
      {(userRole === 'agent' || userRole === 'admin') && dashboardData.agentRating && (
        <div className="agent-metrics">
          <div className="metric-card rating-card">
            <div className="metric-header">
              <h3>Agent Performance</h3>
              <div className="rating-stars">
                {'★'.repeat(Math.floor(dashboardData.agentRating.average_rating))}
                {'☆'.repeat(5 - Math.floor(dashboardData.agentRating.average_rating))}
              </div>
            </div>
            <div className="metric-stats">
              <div className="metric-item">
                <span className="metric-value">{dashboardData.agentRating.average_rating}</span>
                <span className="metric-label">Average Rating</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{dashboardData.agentRating.rating_count}</span>
                <span className="metric-label">Total Reviews</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{dashboardData.agentRating.monthly_rating}</span>
                <span className="metric-label">This Month</span>
              </div>
            </div>
          </div>

          {dashboardData.teamPerformance && (
            <div className="metric-card team-card">
              <div className="metric-header">
                <h3>Team Performance</h3>
                <div className="performance-indicator">
                  <div className="performance-circle">
                    <span>{Math.round(dashboardData.teamPerformance.customer_satisfaction)}%</span>
                  </div>
                </div>
              </div>
              <div className="metric-stats">
                <div className="metric-item">
                  <span className="metric-value">{dashboardData.teamPerformance.average_resolution_time}h</span>
                  <span className="metric-label">Avg Resolution</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">{dashboardData.teamPerformance.breached_sla_count}</span>
                  <span className="metric-label">SLA Breaches</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">{dashboardData.teamPerformance.team_rating}</span>
                  <span className="metric-label">Team Rating</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Incident Sections based on Role */}
      <div className="incidents-container">
        {/* My Incidents */}
        <div className="incidents-section">
          <div className="section-header">
            <div className="section-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <h2 className="section-title">
              {userRole === 'user' ? 'My Incidents' : userRole === 'agent' ? 'My Assigned Incidents' : 'Recent Incidents'}
            </h2>
          </div>

          <div className="incidents-list">
            {dashboardData.myIncidents.length > 0 ? (
              dashboardData.myIncidents.slice(0, 5).map(renderIncidentCard)
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <h3>No incidents yet</h3>
                <p>
                  {userRole === 'user' ? 'Create your first incident report to get started' :
                   'No incidents currently assigned to you'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Second Column - varies by role */}
        <div className="incidents-section">
          <div className="section-header">
            <div className="section-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {userRole === 'user' ? (
                  <>
                    <rect width="7" height="9" x="3" y="3" rx="1"/>
                    <rect width="7" height="5" x="14" y="3" rx="1"/>
                    <rect width="7" height="9" x="14" y="12" rx="1"/>
                    <rect width="7" height="5" x="3" y="16" rx="1"/>
                  </>
                ) : (
                  <>
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12,6 12,12 16,14"/>
                  </>
                )}
              </svg>
            </div>
            <h2 className="section-title">
              {userRole === 'user' ? 'Recent System Incidents' :
               userRole === 'agent' ? 'SLA Watch List' :
               'SLA Breaches & Critical'}
            </h2>
          </div>

          <div className="incidents-list">
            {userRole === 'user' ? (
              dashboardData.recentIncidents.length > 0 ? (
                dashboardData.recentIncidents.slice(0, 5).map(renderIncidentCard)
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="7" height="9" x="3" y="3" rx="1"/>
                      <rect width="7" height="5" x="14" y="3" rx="1"/>
                      <rect width="7" height="9" x="14" y="12" rx="1"/>
                      <rect width="7" height="5" x="3" y="16" rx="1"/>
                    </svg>
                  </div>
                  <h3>All systems running smoothly</h3>
                  <p>No recent system incidents to display</p>
                </div>
              )
            ) : (
              dashboardData.slaIncidents.length > 0 ? (
                dashboardData.slaIncidents.map(renderIncidentCard)
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12,6 12,12 16,14"/>
                    </svg>
                  </div>
                  <h3>All SLAs on track</h3>
                  <p>No incidents approaching or breaching SLA</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}