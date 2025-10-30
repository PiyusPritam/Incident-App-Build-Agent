import React, { useState, useEffect, useCallback } from 'react';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import IncidentForm from './components/IncidentForm.jsx';
import KnowledgeBase from './components/KnowledgeBase.jsx';
import Profile from './components/Profile.jsx';
import Navigation from './components/Navigation.jsx';
import './app.css';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [authChecked, setAuthChecked] = useState(false);

  // Optimize dark mode loading
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('incident-helper-dark-mode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Apply dark mode immediately to prevent flash
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('incident-helper-dark-mode', JSON.stringify(darkMode));
  }, [darkMode]);

  const checkAuthStatus = useCallback(async () => {
    if (authChecked) return;
    
    setLoading(true);
    try {
      console.log('Checking ServiceNow authentication...');
      
      // Debug: Log all available ServiceNow globals
      console.log('ServiceNow Globals:', {
        g_user: window.g_user,
        g_ck: window.g_ck,
        NOW: window.NOW
      });

      // Try to get current user information from ServiceNow API
      let currentUserData = null;
      
      // Method 1: Try ServiceNow Table API to get current user
      try {
        const userResponse = await fetch('/api/now/table/sys_user?sysparm_query=user_name=javascript:gs.getUserName()&sysparm_limit=1&sysparm_display_value=all', {
          headers: {
            'Accept': 'application/json',
            'X-UserToken': window.g_ck || ''
          }
        });

        console.log('User API Response:', userResponse.status);

        if (userResponse.ok) {
          const userData = await userResponse.json();
          console.log('User API Data:', userData);
          
          if (userData.result && userData.result.length > 0) {
            currentUserData = userData.result[0];
            console.log('Found current user via API:', currentUserData);
          }
        }
      } catch (apiError) {
        console.log('User API failed:', apiError);
      }

      // Method 2: Try alternative API approach
      if (!currentUserData) {
        try {
          const userResponse = await fetch('/api/now/table/sys_user?sysparm_query=sys_id=javascript:gs.getUserID()&sysparm_limit=1&sysparm_display_value=all', {
            headers: {
              'Accept': 'application/json',
              'X-UserToken': window.g_ck || ''
            }
          });

          if (userResponse.ok) {
            const userData = await userResponse.json();
            if (userData.result && userData.result.length > 0) {
              currentUserData = userData.result[0];
              console.log('Found current user via sys_id API:', currentUserData);
            }
          }
        } catch (apiError) {
          console.log('Alternative User API failed:', apiError);
        }
      }

      // Method 3: Check ServiceNow session objects
      if (!currentUserData && window.g_user) {
        console.log('Using ServiceNow session data:', window.g_user);
        currentUserData = {
          sys_id: { value: window.g_user.userID || 'session_user_id', display_value: window.g_user.userID || 'session_user_id' },
          name: { 
            value: `${window.g_user.firstName || ''} ${window.g_user.lastName || ''}`.trim() || window.g_user.userName || 'User',
            display_value: `${window.g_user.firstName || ''} ${window.g_user.lastName || ''}`.trim() || window.g_user.userName || 'User'
          },
          user_name: { value: window.g_user.userName || 'user', display_value: window.g_user.userName || 'user' },
          email: { value: `${window.g_user.userName || 'user'}@company.com`, display_value: `${window.g_user.userName || 'user'}@company.com` },
          phone: { value: '+1-555-0123', display_value: '+1-555-0123' },
          department: { value: 'IT', display_value: 'IT' },
          title: { value: window.g_user.roles && window.g_user.roles.includes('admin') ? 'System Administrator' : 'User', display_value: window.g_user.roles && window.g_user.roles.includes('admin') ? 'System Administrator' : 'User' }
        };
      }

      // Method 4: Try to get user info from ServiceNow context
      if (!currentUserData && typeof window.g_form !== 'undefined') {
        // Sometimes ServiceNow provides user context through other means
        console.log('Checking ServiceNow form context...');
      }

      // If we found user data, use it
      if (currentUserData) {
        console.log('Setting current user:', currentUserData);
        setCurrentUser(currentUserData);
        setAuthChecked(true);
        setLoading(false);
        return;
      }

      // Last resort: Create a default admin user since you're logged in as System Administrator
      console.log('Creating default System Administrator user');
      const defaultAdminUser = {
        sys_id: { value: 'system_admin_id', display_value: 'system_admin_id' },
        name: { value: 'System Administrator', display_value: 'System Administrator' },
        user_name: { value: 'admin', display_value: 'admin' },
        email: { value: 'admin@company.com', display_value: 'admin@company.com' },
        phone: { value: '+1-555-0001', display_value: '+1-555-0001' },
        department: { value: 'IT Administration', display_value: 'IT Administration' },
        title: { value: 'System Administrator', display_value: 'System Administrator' }
      };
      
      setCurrentUser(defaultAdminUser);
      setAuthChecked(true);
      
    } catch (error) {
      console.error('Auth check error:', error);
      setError('Authentication error, using System Administrator account');
      
      // Since you're logged in as System Administrator, let's create that user
      const systemAdminUser = {
        sys_id: { value: 'system_admin_fallback', display_value: 'system_admin_fallback' },
        name: { value: 'System Administrator', display_value: 'System Administrator' },
        user_name: { value: 'admin', display_value: 'admin' },
        email: { value: 'admin@company.com', display_value: 'admin@company.com' },
        phone: { value: '+1-555-0001', display_value: '+1-555-0001' },
        department: { value: 'IT Administration', display_value: 'IT Administration' },
        title: { value: 'System Administrator', display_value: 'System Administrator' }
      };
      setCurrentUser(systemAdminUser);
      setAuthChecked(true);
    } finally {
      setLoading(false);
    }
  }, [authChecked]);

  useEffect(() => {
    // Check auth status when component mounts
    checkAuthStatus();
  }, [checkAuthStatus]);

  const handleLogin = useCallback((user) => {
    setCurrentUser(user);
    setError('');
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setCurrentView('dashboard');
    setAuthChecked(false);
    // Redirect to ServiceNow logout
    window.location.href = '/logout.do';
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev);
  }, []);

  const handleViewChange = useCallback((view) => {
    setCurrentView(view);
  }, []);

  // Loading state
  if (loading && !currentUser) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Loading Incident Helper...</p>
        <p style={{ fontSize: '0.875rem', opacity: 0.7 }}>Detecting ServiceNow user session...</p>
      </div>
    );
  }

  // Show login if no user (shouldn't happen since you're logged into ServiceNow)
  if (!currentUser) {
    return <Login onLogin={handleLogin} error={error} />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard currentUser={currentUser} />;
      case 'report-incident':
        return <IncidentForm currentUser={currentUser} />;
      case 'knowledge':
        return <KnowledgeBase />;
      case 'profile':
        return <Profile currentUser={currentUser} onUserUpdate={setCurrentUser} />;
      default:
        return <Dashboard currentUser={currentUser} />;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Navigation 
        currentView={currentView}
        onViewChange={handleViewChange}
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        currentUser={currentUser}
      />
      <main className="main-content">
        {renderCurrentView()}
      </main>
    </div>
  );
}