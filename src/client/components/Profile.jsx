import React, { useState, useEffect } from 'react';
import './Profile.css';

export default function Profile({ currentUser, onUserUpdate }) {
  const [profile, setProfile] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    mobile_phone: '',
    department: '',
    location: '',
    title: '',
    manager: ''
  });
  const [originalProfile, setOriginalProfile] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('personal');

  useEffect(() => {
    if (currentUser) {
      loadUserProfile();
    }
  }, [currentUser]);

  const loadUserProfile = async () => {
    setLoading(true);
    try {
      const userId = typeof currentUser.sys_id === 'object' ? 
        currentUser.sys_id.value : 
        currentUser.sys_id;

      const response = await fetch(`/api/now/table/sys_user/${userId}?sysparm_display_value=all`, {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (response.ok) {
        const userData = await response.json();
        const user = userData.result;
        
        const profileData = {
          first_name: typeof user.first_name === 'object' ? user.first_name.display_value : user.first_name || '',
          last_name: typeof user.last_name === 'object' ? user.last_name.display_value : user.last_name || '',
          email: typeof user.email === 'object' ? user.email.display_value : user.email || '',
          phone: typeof user.phone === 'object' ? user.phone.display_value : user.phone || '',
          mobile_phone: typeof user.mobile_phone === 'object' ? user.mobile_phone.display_value : user.mobile_phone || '',
          department: typeof user.department === 'object' ? user.department.display_value : user.department || '',
          location: typeof user.location === 'object' ? user.location.display_value : user.location || '',
          title: typeof user.title === 'object' ? user.title.display_value : user.title || '',
          manager: typeof user.manager === 'object' ? user.manager.display_value : user.manager || ''
        };

        setProfile(profileData);
        setOriginalProfile(profileData);
      } else {
        setError('Failed to load profile data');
      }
    } catch (err) {
      console.error('Profile error:', err);
      setError('Error loading profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const userId = typeof currentUser.sys_id === 'object' ? 
        currentUser.sys_id.value : 
        currentUser.sys_id;

      // Only send changed fields
      const changedFields = {};
      Object.keys(profile).forEach(key => {
        if (profile[key] !== originalProfile[key]) {
          changedFields[key] = profile[key];
        }
      });

      if (Object.keys(changedFields).length === 0) {
        setSuccess('No changes to save');
        return;
      }

      const response = await fetch(`/api/now/table/sys_user/${userId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify(changedFields)
      });

      if (response.ok) {
        const result = await response.json();
        setSuccess('Profile updated successfully!');
        setOriginalProfile(profile);
        
        // Update the current user data in parent component
        onUserUpdate(result.result);
      } else {
        const errorData = await response.json();
        setError(errorData.error?.message || 'Failed to update profile');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setProfile(originalProfile);
    setSuccess('');
    setError('');
  };

  const hasChanges = () => {
    return Object.keys(profile).some(key => profile[key] !== originalProfile[key]);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const userName = typeof currentUser.name === 'object' ? 
    currentUser.name.display_value : 
    currentUser.name || 'User';

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          <div className="avatar-circle">
            {(profile.first_name?.[0] || 'U').toUpperCase()}
          </div>
        </div>
        <div className="profile-info">
          <h1>👤 {userName}</h1>
          <p>Manage your profile information and preferences</p>
        </div>
      </div>

      {success && <div className="success-message">{success}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="profile-content">
        <div className="profile-tabs">
          <button 
            className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
          >
            Personal Info
          </button>
          <button 
            className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            Contact Details
          </button>
          <button 
            className={`tab-btn ${activeTab === 'work' ? 'active' : ''}`}
            onClick={() => setActiveTab('work')}
          >
            Work Information
          </button>
        </div>

        <form onSubmit={handleSave} className="profile-form">
          {activeTab === 'personal' && (
            <div className="tab-content">
              <h3>Personal Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="first_name" className="form-label">First Name</label>
                  <input
                    id="first_name"
                    type="text"
                    name="first_name"
                    value={profile.first_name}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="last_name" className="form-label">Last Name</label>
                  <input
                    id="last_name"
                    type="text"
                    name="last_name"
                    value={profile.last_name}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="tab-content">
              <h3>Contact Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mobile_phone" className="form-label">Mobile Phone</label>
                  <input
                    id="mobile_phone"
                    type="tel"
                    name="mobile_phone"
                    value={profile.mobile_phone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'work' && (
            <div className="tab-content">
              <h3>Work Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="title" className="form-label">Job Title</label>
                  <input
                    id="title"
                    type="text"
                    name="title"
                    value={profile.title}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="department" className="form-label">Department</label>
                  <input
                    id="department"
                    type="text"
                    name="department"
                    value={profile.department}
                    onChange={handleChange}
                    className="form-input"
                    readOnly
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location" className="form-label">Location</label>
                  <input
                    id="location"
                    type="text"
                    name="location"
                    value={profile.location}
                    onChange={handleChange}
                    className="form-input"
                    readOnly
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="manager" className="form-label">Manager</label>
                  <input
                    id="manager"
                    type="text"
                    name="manager"
                    value={profile.manager}
                    onChange={handleChange}
                    className="form-input"
                    readOnly
                  />
                </div>
              </div>
            </div>
          )}

          <div className="form-actions">
            <button 
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
              disabled={!hasChanges()}
            >
              Reset Changes
            </button>
            
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={saving || !hasChanges()}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}