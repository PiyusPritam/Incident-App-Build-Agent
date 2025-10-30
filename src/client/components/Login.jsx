import React, { useState } from 'react';
import './Login.css';

export default function Login({ onLogin, error: propError }) {
  const [credentials, setCredentials] = useState({
    username: 'admin',
    password: 'admin'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(propError || '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // For demo purposes, accept any credentials or use default admin user
      const mockUser = {
        sys_id: { value: 'admin_user_id', display_value: 'admin_user_id' },
        name: { value: 'System Admin', display_value: 'System Admin' },
        user_name: { value: credentials.username || 'admin', display_value: credentials.username || 'admin' },
        email: { value: (credentials.username || 'admin') + '@company.com', display_value: (credentials.username || 'admin') + '@company.com' },
        phone: { value: '+1-555-0100', display_value: '+1-555-0100' },
        department: { value: 'IT Administration', display_value: 'IT Administration' },
        title: { value: 'System Administrator', display_value: 'System Administrator' }
      };

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onLogin(mockUser);
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleDemoLogin = () => {
    const demoUsers = [
      {
        sys_id: { value: 'user_1', display_value: 'user_1' },
        name: { value: 'John Smith', display_value: 'John Smith' },
        user_name: { value: 'john.smith', display_value: 'john.smith' },
        email: { value: 'john.smith@company.com', display_value: 'john.smith@company.com' },
        phone: { value: '+1-555-0101', display_value: '+1-555-0101' },
        department: { value: 'IT', display_value: 'IT' },
        title: { value: 'End User', display_value: 'End User' }
      },
      {
        sys_id: { value: 'agent_1', display_value: 'agent_1' },
        name: { value: 'Sarah Johnson', display_value: 'Sarah Johnson' },
        user_name: { value: 'sarah.johnson', display_value: 'sarah.johnson' },
        email: { value: 'sarah.johnson@company.com', display_value: 'sarah.johnson@company.com' },
        phone: { value: '+1-555-0201', display_value: '+1-555-0201' },
        department: { value: 'IT Support', display_value: 'IT Support' },
        title: { value: 'Support Agent', display_value: 'Support Agent' }
      },
      {
        sys_id: { value: 'admin_1', display_value: 'admin_1' },
        name: { value: 'System Administrator', display_value: 'System Administrator' },
        user_name: { value: 'admin', display_value: 'admin' },
        email: { value: 'admin@company.com', display_value: 'admin@company.com' },
        phone: { value: '+1-555-0001', display_value: '+1-555-0001' },
        department: { value: 'IT Administration', display_value: 'IT Administration' },
        title: { value: 'System Administrator', display_value: 'System Administrator' }
      }
    ];

    const randomUser = demoUsers[Math.floor(Math.random() * demoUsers.length)];
    onLogin(randomUser);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">🎯</div>
          <h1>Incident Helper</h1>
          <p>Sign in to report incidents and access knowledge base</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">⚠️ {error}</div>}
          
          <div className="form-group">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              id="username"
              type="text"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? '🔄 Signing in...' : '🚀 Sign In'}
          </button>
        </form>

        <div className="login-divider">
          <span>or</span>
        </div>

        <button 
          type="button" 
          className="btn btn-secondary btn-full"
          onClick={handleDemoLogin}
        >
          🎮 Try Demo Mode
        </button>

        <div className="login-footer">
          <p>💡 Demo credentials: admin / admin</p>
          <p>📞 Need help? Contact your system administrator</p>
        </div>
      </div>
    </div>
  );
}