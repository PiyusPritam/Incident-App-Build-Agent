import React, { useState, useEffect } from 'react';
import './IncidentForm.css';

export default function IncidentForm({ currentUser }) {
  const [incidentData, setIncidentData] = useState({
    short_description: '',
    description: '',
    urgency: '3',
    impact: '3',
    category: '',
    subcategory: '',
    contact_type: 'phone'
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await fetch('/api/now/table/sys_choice?sysparm_query=name=incident^element=category&sysparm_display_value=all', {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCategories(data.result || []);
      }
    } catch (err) {
      console.error('Error loading categories:', err);
    }
  };

  const handleChange = (e) => {
    setIncidentData({
      ...incidentData,
      [e.target.name]: e.target.value
    });
  };

  const calculatePriority = (urgency, impact) => {
    const urgencyNum = parseInt(urgency);
    const impactNum = parseInt(impact);
    
    // ServiceNow priority calculation matrix
    if (urgencyNum === 1 && impactNum === 1) return '1'; // Critical
    if (urgencyNum === 1 && impactNum === 2) return '2'; // High
    if (urgencyNum === 1 && impactNum === 3) return '3'; // Medium
    if (urgencyNum === 2 && impactNum === 1) return '2'; // High
    if (urgencyNum === 2 && impactNum === 2) return '3'; // Medium
    if (urgencyNum === 2 && impactNum === 3) return '4'; // Low
    if (urgencyNum === 3 && impactNum === 1) return '3'; // Medium
    if (urgencyNum === 3 && impactNum === 2) return '4'; // Low
    if (urgencyNum === 3 && impactNum === 3) return '4'; // Low
    
    return '4'; // Default to Low
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const userId = typeof currentUser.sys_id === 'object' ? 
        currentUser.sys_id.value : 
        currentUser.sys_id;

      const priority = calculatePriority(incidentData.urgency, incidentData.impact);

      const incidentPayload = {
        caller_id: userId,
        short_description: incidentData.short_description,
        description: incidentData.description || incidentData.short_description,
        urgency: incidentData.urgency,
        impact: incidentData.impact,
        priority: priority,
        state: '1', // New
        category: incidentData.category,
        subcategory: incidentData.subcategory,
        contact_type: incidentData.contact_type,
        opened_by: userId
      };

      const response = await fetch('/api/now/table/incident', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify(incidentPayload)
      });

      if (response.ok) {
        const result = await response.json();
        const incidentNumber = result.result.number;
        setSuccess(`Incident ${incidentNumber} created successfully!`);
        
        // Reset form
        setIncidentData({
          short_description: '',
          description: '',
          urgency: '3',
          impact: '3',
          category: '',
          subcategory: '',
          contact_type: 'phone'
        });
      } else {
        const errorData = await response.json();
        setError(errorData.error?.message || 'Failed to create incident');
      }
    } catch (err) {
      console.error('Error creating incident:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityLabel = (urgency, impact) => {
    const priority = calculatePriority(urgency, impact);
    switch (priority) {
      case '1': return 'Critical';
      case '2': return 'High';
      case '3': return 'Medium';
      case '4': return 'Low';
      default: return 'Low';
    }
  };

  const getPriorityColor = (urgency, impact) => {
    const priority = calculatePriority(urgency, impact);
    switch (priority) {
      case '1': return '#dc3545'; // Critical
      case '2': return '#fd7e14'; // High
      case '3': return '#ffc107'; // Medium
      case '4': return '#28a745'; // Low
      default: return '#6c757d';
    }
  };

  return (
    <div className="incident-form-container">
      <div className="incident-form-header">
        <h1>🚨 Report an Incident</h1>
        <p>Describe the issue you're experiencing and we'll help resolve it</p>
      </div>

      {success && <div className="success-message">{success}</div>}
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="incident-form">
        <div className="form-grid">
          <div className="form-section">
            <h3>Incident Details</h3>
            
            <div className="form-group">
              <label htmlFor="short_description" className="form-label">
                Short Description *
              </label>
              <input
                id="short_description"
                type="text"
                name="short_description"
                value={incidentData.short_description}
                onChange={handleChange}
                className="form-input"
                placeholder="Brief summary of the issue"
                required
                maxLength="160"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Detailed Description
              </label>
              <textarea
                id="description"
                name="description"
                value={incidentData.description}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Provide detailed information about the issue, including steps to reproduce, error messages, etc."
                rows="6"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category" className="form-label">Category</label>
                <select
                  id="category"
                  name="category"
                  value={incidentData.category}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => {
                    const value = typeof category.value === 'object' ? 
                      category.value.display_value : 
                      category.value;
                    const label = typeof category.label === 'object' ? 
                      category.label.display_value : 
                      category.label || value;
                    
                    return (
                      <option key={category.sys_id?.value || category.sys_id} value={value}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="contact_type" className="form-label">Contact Type</label>
                <select
                  id="contact_type"
                  name="contact_type"
                  value={incidentData.contact_type}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="phone">Phone</option>
                  <option value="email">Email</option>
                  <option value="web">Web</option>
                  <option value="walk-in">Walk-in</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Priority Assessment</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="urgency" className="form-label">Urgency</label>
                <select
                  id="urgency"
                  name="urgency"
                  value={incidentData.urgency}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="1">1 - High</option>
                  <option value="2">2 - Medium</option>
                  <option value="3">3 - Low</option>
                </select>
                <small className="form-help">How quickly does this need to be resolved?</small>
              </div>

              <div className="form-group">
                <label htmlFor="impact" className="form-label">Impact</label>
                <select
                  id="impact"
                  name="impact"
                  value={incidentData.impact}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="1">1 - High</option>
                  <option value="2">2 - Medium</option>
                  <option value="3">3 - Low</option>
                </select>
                <small className="form-help">How many users are affected?</small>
              </div>
            </div>

            <div className="priority-indicator">
              <div className="priority-label">Calculated Priority:</div>
              <div 
                className="priority-badge"
                style={{ backgroundColor: getPriorityColor(incidentData.urgency, incidentData.impact) }}
              >
                {getPriorityLabel(incidentData.urgency, incidentData.impact)}
              </div>
            </div>

            <div className="priority-matrix">
              <h4>Priority Matrix</h4>
              <div className="matrix">
                <div className="matrix-header">
                  <div></div>
                  <div>Impact: High</div>
                  <div>Impact: Medium</div>
                  <div>Impact: Low</div>
                </div>
                <div className="matrix-row">
                  <div>Urgency: High</div>
                  <div className="matrix-cell critical">Critical</div>
                  <div className="matrix-cell high">High</div>
                  <div className="matrix-cell medium">Medium</div>
                </div>
                <div className="matrix-row">
                  <div>Urgency: Medium</div>
                  <div className="matrix-cell high">High</div>
                  <div className="matrix-cell medium">Medium</div>
                  <div className="matrix-cell low">Low</div>
                </div>
                <div className="matrix-row">
                  <div>Urgency: Low</div>
                  <div className="matrix-cell medium">Medium</div>
                  <div className="matrix-cell low">Low</div>
                  <div className="matrix-cell low">Low</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary btn-lg"
            disabled={loading}
          >
            {loading ? 'Creating Incident...' : 'Submit Incident'}
          </button>
        </div>
      </form>
    </div>
  );
}