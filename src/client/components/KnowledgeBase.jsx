import React, { useState, useEffect } from 'react';
import './KnowledgeBase.css';

export default function KnowledgeBase() {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadKnowledgeBase();
  }, []);

  const loadKnowledgeBase = async () => {
    setLoading(true);
    try {
      // First try to load knowledge articles with a simple query
      let articlesResponse;
      try {
        articlesResponse = await fetch('/api/now/table/kb_knowledge?sysparm_query=workflow_state=published^ORDERBYDESCsys_updated_on&sysparm_display_value=true&sysparm_fields=number,short_description,text,category,kb_category,sys_created_on,sys_updated_on,author,rating,sys_view_count,sys_id&sysparm_limit=50', {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-UserToken': window.g_ck || ''
          }
        });
      } catch (apiError) {
        console.log('API call failed, using sample data');
        // If API fails, provide sample knowledge base data
        setSampleData();
        return;
      }

      if (articlesResponse && articlesResponse.ok) {
        const articlesData = await articlesResponse.json();
        if (articlesData.result && articlesData.result.length > 0) {
          setArticles(articlesData.result);
          // Extract categories from articles
          const categorySet = new Set();
          articlesData.result.forEach(article => {
            const category = typeof article.category === 'object' ? 
              article.category.display_value : 
              article.category;
            if (category && category.trim()) {
              categorySet.add(category);
            }
          });
          setCategories(Array.from(categorySet).sort());
        } else {
          setSampleData();
        }
      } else {
        setSampleData();
      }
    } catch (err) {
      console.error('Knowledge base error:', err);
      setSampleData();
    } finally {
      setLoading(false);
    }
  };

  const setSampleData = () => {
    // Provide sample knowledge base articles if no data is available
    const sampleArticles = [
      {
        sys_id: 'kb001',
        number: 'KB0001001',
        short_description: 'How to Reset Your Password',
        text: '<h3>Password Reset Instructions</h3><p>Follow these steps to reset your password:</p><ol><li>Click on "Forgot Password" link on the login page</li><li>Enter your username or email address</li><li>Check your email for reset instructions</li><li>Follow the link in the email to create a new password</li><li>Log in with your new credentials</li></ol><p>If you continue to have issues, contact the IT Help Desk.</p>',
        category: 'Authentication',
        author: 'IT Support Team',
        sys_created_on: '2024-01-15 10:30:00',
        sys_updated_on: '2024-01-20 14:15:00',
        sys_view_count: '245'
      },
      {
        sys_id: 'kb002',
        number: 'KB0001002',
        short_description: 'VPN Connection Issues',
        text: '<h3>Troubleshooting VPN Connection Problems</h3><p>Common solutions for VPN connectivity issues:</p><ul><li><strong>Check Internet Connection:</strong> Ensure you have a stable internet connection</li><li><strong>Update VPN Client:</strong> Make sure you are using the latest version</li><li><strong>Try Different Servers:</strong> Connect to different VPN server locations</li><li><strong>Restart Network Adapter:</strong> Disable and re-enable your network adapter</li><li><strong>Check Firewall Settings:</strong> Ensure VPN traffic is not blocked</li></ul><p>For advanced troubleshooting, contact your network administrator.</p>',
        category: 'Network',
        author: 'Network Team',
        sys_created_on: '2024-01-10 09:15:00',
        sys_updated_on: '2024-01-25 16:30:00',
        sys_view_count: '189'
      },
      {
        sys_id: 'kb003',
        number: 'KB0001003',
        short_description: 'Email Configuration for Mobile Devices',
        text: '<h3>Setting Up Email on Mobile Devices</h3><p>Configure your work email on your mobile device:</p><h4>For iOS (iPhone/iPad):</h4><ol><li>Go to Settings > Mail > Accounts</li><li>Tap "Add Account" and select "Exchange"</li><li>Enter your email address and password</li><li>Allow the device to automatically configure settings</li></ol><h4>For Android:</h4><ol><li>Open Gmail or your preferred email app</li><li>Go to Settings > Add Account</li><li>Select "Exchange" or "Corporate"</li><li>Enter your credentials and server settings</li></ol><p><strong>Server Settings:</strong></p><ul><li>Server: mail.company.com</li><li>Port: 993 (IMAP) or 995 (POP3)</li><li>Security: SSL/TLS</li></ul>',
        category: 'Email',
        author: 'IT Support Team',
        sys_created_on: '2024-01-08 11:45:00',
        sys_updated_on: '2024-01-22 13:20:00',
        sys_view_count: '156'
      },
      {
        sys_id: 'kb004',
        number: 'KB0001004',
        short_description: 'Software Installation Guidelines',
        text: '<h3>Installing Software on Company Devices</h3><p>Follow these guidelines when installing software:</p><h4>Approved Software:</h4><ul><li>Check the approved software list in the company portal</li><li>Request approval for new software through IT</li><li>Use official download sources only</li></ul><h4>Installation Process:</h4><ol><li>Ensure you have administrator privileges</li><li>Download software from official sources</li><li>Run antivirus scan on downloaded files</li><li>Follow installation prompts carefully</li><li>Restart your computer if required</li></ol><h4>Security Considerations:</h4><ul><li>Never install pirated or unlicensed software</li><li>Avoid software from unknown sources</li><li>Keep all software updated with latest patches</li></ul><p>Contact IT if you need assistance with software installation.</p>',
        category: 'Software',
        author: 'Security Team',
        sys_created_on: '2024-01-12 14:20:00',
        sys_updated_on: '2024-01-28 10:45:00',
        sys_view_count: '298'
      },
      {
        sys_id: 'kb005',
        number: 'KB0001005',
        short_description: 'Printer Setup and Troubleshooting',
        text: '<h3>Setting Up and Troubleshooting Printers</h3><h4>Adding a Network Printer:</h4><ol><li>Go to Settings > Devices > Printers & scanners</li><li>Click "Add a printer or scanner"</li><li>Select your printer from the list</li><li>Install any required drivers</li><li>Set as default if needed</li></ol><h4>Common Issues:</h4><ul><li><strong>Printer Not Found:</strong> Check network connectivity and printer power</li><li><strong>Print Jobs Stuck:</strong> Clear print queue and restart print spooler</li><li><strong>Poor Print Quality:</strong> Check ink/toner levels and clean print heads</li><li><strong>Paper Jams:</strong> Remove jammed paper carefully and check for debris</li></ul><h4>Print Queue Management:</h4><p>To clear stuck print jobs:</p><ol><li>Open Control Panel > Devices and Printers</li><li>Right-click on your printer</li><li>Select "See what\'s printing"</li><li>Cancel problematic jobs</li></ol>',
        category: 'Hardware',
        author: 'IT Support Team',
        sys_created_on: '2024-01-05 16:10:00',
        sys_updated_on: '2024-01-18 12:35:00',
        sys_view_count: '134'
      }
    ];

    setArticles(sampleArticles);
    setCategories(['Authentication', 'Network', 'Email', 'Software', 'Hardware']);
    setError('');
  };

  const filteredArticles = articles.filter(article => {
    const shortDescription = typeof article.short_description === 'object' ? 
      article.short_description.display_value : 
      article.short_description || '';
    const text = typeof article.text === 'object' ? 
      article.text.display_value : 
      article.text || '';
    const category = typeof article.category === 'object' ? 
      article.category.display_value : 
      article.category || '';

    const matchesSearch = searchTerm === '' || 
      shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
      text.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === '' || category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const stripHtml = (html) => {
    if (!html) return '';
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || '';
  };

  const truncateText = (text, maxLength = 200) => {
    if (!text) return '';
    const cleanText = stripHtml(text);
    if (cleanText.length <= maxLength) return cleanText;
    return cleanText.substr(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="modern-spinner"></div>
        <p className="loading-text">Loading knowledge base...</p>
      </div>
    );
  }

  if (selectedArticle) {
    const shortDescription = typeof selectedArticle.short_description === 'object' ? 
      selectedArticle.short_description.display_value : 
      selectedArticle.short_description;
    const text = typeof selectedArticle.text === 'object' ? 
      selectedArticle.text.display_value : 
      selectedArticle.text;
    const author = typeof selectedArticle.author === 'object' ? 
      selectedArticle.author.display_value : 
      selectedArticle.author;
    const category = typeof selectedArticle.category === 'object' ? 
      selectedArticle.category.display_value : 
      selectedArticle.category;
    const number = typeof selectedArticle.number === 'object' ? 
      selectedArticle.number.display_value : 
      selectedArticle.number;

    return (
      <div className="knowledge-article-view">
        <div className="article-header">
          <button 
            className="btn btn-secondary back-btn modern-btn"
            onClick={() => setSelectedArticle(null)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7"/>
              <path d="m19 12H5"/>
            </svg>
            Back to Knowledge Base
          </button>
          <div className="article-meta">
            <span className="article-number modern-badge">{number}</span>
            {category && <span className="article-category modern-badge secondary">{category}</span>}
          </div>
        </div>

        <div className="article-content modern-card">
          <h1 className="article-title">{shortDescription}</h1>
          
          <div className="article-info modern-info-grid">
            <div className="info-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span><strong>Author:</strong> {author}</span>
            </div>
            <div className="info-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                <line x1="16" x2="16" y1="2" y2="6"/>
                <line x1="8" x2="8" y1="2" y2="6"/>
                <line x1="3" x2="21" y1="10" y2="10"/>
              </svg>
              <span><strong>Created:</strong> {formatDate(selectedArticle.sys_created_on)}</span>
            </div>
            <div className="info-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v4"/>
                <path d="M16 2v4"/>
                <rect width="18" height="18" x="3" y="4" rx="2"/>
                <path d="M3 10h18"/>
                <path d="M8 14h.01"/>
                <path d="M12 14h.01"/>
                <path d="M16 14h.01"/>
                <path d="M8 18h.01"/>
                <path d="M12 18h.01"/>
                <path d="M16 18h.01"/>
              </svg>
              <span><strong>Updated:</strong> {formatDate(selectedArticle.sys_updated_on)}</span>
            </div>
            {selectedArticle.sys_view_count && (
              <div className="info-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <span><strong>Views:</strong> {selectedArticle.sys_view_count}</span>
              </div>
            )}
          </div>

          <div 
            className="article-text modern-content"
            dangerouslySetInnerHTML={{ __html: text }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="knowledge-base modern-layout">
      <div className="knowledge-header modern-header">
        <div className="header-content">
          <div className="header-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
            </svg>
          </div>
          <h1>Knowledge Base</h1>
          <p>Find solutions and answers to common issues</p>
        </div>
      </div>

      {error && (
        <div className="error-message modern-alert">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" x2="12" y1="8" y2="12"/>
            <line x1="12" x2="12.01" y1="16" y2="16"/>
          </svg>
          {error}
        </div>
      )}

      <div className="knowledge-filters modern-filters">
        <div className="search-section">
          <div className="search-input-wrapper">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input search-input modern-input"
              placeholder="Search articles..."
            />
          </div>
        </div>

        <div className="filter-section">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-select category-select modern-select"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="results-count modern-badge info">
          {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
        </div>
      </div>

      <div className="articles-grid modern-grid">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => {
            const shortDescription = typeof article.short_description === 'object' ? 
              article.short_description.display_value : 
              article.short_description;
            const text = typeof article.text === 'object' ? 
              article.text.display_value : 
              article.text;
            const author = typeof article.author === 'object' ? 
              article.author.display_value : 
              article.author;
            const category = typeof article.category === 'object' ? 
              article.category.display_value : 
              article.category;
            const number = typeof article.number === 'object' ? 
              article.number.display_value : 
              article.number;

            return (
              <div 
                key={article.sys_id?.value || article.sys_id} 
                className="article-card modern-card clickable"
                onClick={() => setSelectedArticle(article)}
              >
                <div className="article-card-header">
                  <span className="article-number modern-badge">{number}</span>
                  {category && <span className="article-category modern-badge secondary">{category}</span>}
                </div>
                
                <h3 className="article-title">{shortDescription}</h3>
                
                <p className="article-preview">
                  {truncateText(text)}
                </p>
                
                <div className="article-footer">
                  <div className="footer-left">
                    <span className="article-author">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                      {author}
                    </span>
                    <span className="article-date">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                        <line x1="16" x2="16" y1="2" y2="6"/>
                        <line x1="8" x2="8" y1="2" y2="6"/>
                        <line x1="3" x2="21" y1="10" y2="10"/>
                      </svg>
                      {formatDate(article.sys_created_on)}
                    </span>
                  </div>
                  {article.sys_view_count && (
                    <span className="article-views">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                      {article.sys_view_count}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-articles modern-empty-state">
            <div className="empty-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <h3>No articles found</h3>
            <p>Try adjusting your search terms or browse all categories</p>
            {searchTerm || selectedCategory ? (
              <button 
                className="btn btn-primary modern-btn"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('');
                }}
              >
                Clear Filters
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}