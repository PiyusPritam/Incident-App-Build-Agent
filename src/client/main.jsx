import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app.jsx';

// Wait for DOM and hide loading screen when React mounts
function initializeApp() {
  try {
    const rootElement = document.getElementById("root");
    
    if (!rootElement) {
      console.error('Root element not found');
      return;
    }

    // Hide the loading screen
    const loadingElement = document.getElementById('app-loading');
    if (loadingElement) {
      loadingElement.style.display = 'none';
    }

    // Create React root and render app
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    
    console.log('Incident Helper app initialized successfully');
    
  } catch (error) {
    console.error('Failed to initialize Incident Helper app:', error);
    
    // Show error in root element
    const rootElement = document.getElementById("root");
    if (rootElement) {
      rootElement.innerHTML = `
        <div style="
          display: flex; 
          align-items: center; 
          justify-content: center; 
          min-height: 100vh; 
          background: #fee2e2; 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          text-align: center;
          padding: 2rem;
        ">
          <div>
            <h1 style="color: #dc2626; margin-bottom: 1rem;">⚠️ Application Error</h1>
            <p style="color: #7f1d1d; margin-bottom: 1rem;">Failed to load the Incident Helper application.</p>
            <p style="color: #7f1d1d; margin-bottom: 1rem; font-size: 0.875rem; font-family: monospace;">${error.message}</p>
            <button 
              onclick="window.location.reload()" 
              style="
                background: #dc2626; 
                color: white; 
                border: none; 
                padding: 0.75rem 1.5rem; 
                border-radius: 0.5rem; 
                font-weight: 600; 
                cursor: pointer;
              "
            >
              Reload Page
            </button>
          </div>
        </div>
      `;
    }
  }
}

// Initialize when DOM is ready or immediately if already ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  // DOM is already ready, initialize immediately
  initializeApp();
}