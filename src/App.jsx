import React, { useState, useEffect, useRef } from 'react';
import hljs from 'highlight.js';
import './App.css';

const API_BASE = 'http://localhost:5000/api';

// ==========================================
// CENTRAL GRADIENT GRAPHIC SVG ASSETS
// ==========================================
function FoxLogo() {
  return (
    <svg className="fox-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="foxGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff4500" />
          <stop offset="50%" stopColor="#ff8c00" />
          <stop offset="100%" stopColor="#ff0000" />
        </linearGradient>
      </defs>
      <path d="M 50 15 C 45 20, 38 28, 30 35 C 22 42, 12 40, 15 42 C 22 43, 26 45, 29 49 C 33 54, 38 43, 44 43 C 50 43, 52 50, 50 58 C 48 66, 52 64, 55 58 C 58 50, 58 40, 55 30 C 53 22, 53 12, 50 15 Z" fill="#ff0000" />
      <path d="M 33 50 C 25 55, 12 65, 15 78 C 18 90, 40 92, 60 85 C 80 78, 90 68, 88 62 C 85 55, 75 62, 78 72 C 80 80, 75 82, 70 82 C 55 82, 36 78, 38 64 C 39 58, 36 53, 33 50 Z" fill="url(#foxGradient)" />
    </svg>
  );
}

function HomeIcon() { return <svg className="gradient-nav-icon" viewBox="0 0 24 24" fill="url(#foxGradient)"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>; }
function SearchIcon() { return <svg className="gradient-nav-icon" viewBox="0 0 24 24" fill="url(#foxGradient)"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>; }
function PlusIcon() { return <svg className="gradient-nav-icon" viewBox="0 0 24 24" fill="url(#foxGradient)"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>; }
function SettingsIcon() { return <svg className="gradient-nav-icon" viewBox="0 0 24 24" fill="url(#foxGradient)"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>; }
function UserIcon() { return <svg className="gradient-nav-icon" viewBox="0 0 24 24" fill="url(#foxGradient)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>; }

// ==========================================
// INDIVIDUAL POST FEED COMPONENT
// ==========================================
function CodeCard({ post, onLike }) {
  const codeRef = useRef(null);
  
  useEffect(() => {
    if (codeRef.current) {
      codeRef.current.removeAttribute('data-highlighted');
      hljs.highlightElement(codeRef.current);
    }
  }, [post.code]);

  const avatarUrl = `https://api.dicebear.com/7.x/bottts/svg?seed=${post.username}`;

  return (
    <article className="ig-card">
      <div className="ig-card-header">
        <div className="ig-avatar-wrapper">
          <img src={avatarUrl} alt="pfp" className="ig-avatar" />
        </div>
        <div className="ig-header-info">
          <span className="ig-username">@{post.username}</span>
          <span className="ig-location">Row ID: {post.id} • {post.language}</span>
        </div>
        <button className="ig-more-btn">•••</button>
      </div>
      <div className="ig-code-canvas">
        <pre><code ref={codeRef} className={`language-${post.language}`}>{post.code}</code></pre>
      </div>
      <div className="ig-action-bar">
        <div className="ig-left-actions">
          <button className="ig-icon-btn" onClick={() => onLike(post.id)}>❤️</button>
          <button className="ig-icon-btn">💬</button>
        </div>
        <button className="ig-icon-btn" onClick={() => { navigator.clipboard.writeText(post.code); alert("Copied to clipboard! 📋"); }}>📥</button>
      </div>
      <div className="ig-card-content">
        <p className="ig-likes-count">{post.likes || 0} upvotes</p>
        <p className="ig-caption"><span className="ig-caption-username">{post.username}</span>{post.caption}</p>
      </div>
    </article>
  );
}

// ==========================================
// CORE APPLICATION ENGINE
// ==========================================
function App() {
  // --- STATE SYSTEMS ---
  const [activeTab, setActiveTab] = useState('feed'); 
  const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem('coders_session')) || null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form States
  const [authMode, setAuthMode] = useState('login'); 
  const [authForm, setAuthForm] = useState({ username: '', email: '', password: '' });
  const [codeText, setCodeText] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [captionText, setCaptionText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [settingsForm, setSettingsForm] = useState({ bio: currentUser?.bio || '', website: currentUser?.website || '' });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/posts`);
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (err) {
      console.error("Database storage cluster could not be reached:", err);
    }
    setLoading(false);
  };

  // --- AUTHENTICATION SYSTEMS ---
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    const endpoint = authMode === 'signup' ? '/auth/signup' : '/auth/login';
    
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm)
      });
      const data = await res.json();

      if (!res.ok) return alert(data.error || "Authentication process threw an error.");

      localStorage.setItem('coders_session', JSON.stringify(data));
      setCurrentUser(data);
      setSettingsForm({ bio: data.bio || '', website: data.website || '' });
      setActiveTab('feed');
    } catch (err) {
      alert("Failed to communicate with authorization cluster gateway.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('coders_session');
    setCurrentUser(null);
    setAuthForm({ username: '', email: '', password: '' });
    setActiveTab('feed');
  };

  // --- CONTENT INSERT ENGINES ---
  const handlePublish = async (e) => {
    e.preventDefault();
    if (!codeText.trim()) return;

    try {
      const res = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: currentUser ? currentUser.username : "anonymous_coder",
          language,
          code: codeText,
          caption: captionText
        })
      });

      if (res.ok) {
        const newPostRow = await res.json();
        setPosts([newPostRow, ...posts]);
        setCodeText('');
        setCaptionText('');
        setActiveTab('feed');
      }
    } catch (err) {
      alert("Failed to compile row mapping onto the database.");
    }
  };

  // UPDATED SINGLE-LIKE PASSTHROUGH
  const handleToggleLike = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/posts/${id}/like`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: currentUser ? currentUser.username : "anonymous_coder"
        })
      });
      
      if (res.ok) {
        const updatedPost = await res.json();
        setPosts(posts.map(p => p.id === id ? updatedPost : p));
      }
    } catch (err) {
      console.error("Upvote logic failed:", err);
    }
  };

  const handleUpdateSettings = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    
    const updatedSession = { ...currentUser, bio: settingsForm.bio, website: settingsForm.website };
    localStorage.setItem('coders_session', JSON.stringify(updatedSession));
    setCurrentUser(updatedSession);
    alert("Profile configurations synchronized locally! 💾");
    setActiveTab('profile');
  };

  // --- MATRIX REGEX FILTERS ---
  const filteredPosts = posts.filter(p => 
    p.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.caption.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentUserPosts = posts.filter(p => p.username === currentUser?.username);

  return (
    <div className="app-responsive-layout">
      
      {/* DESKTOP SIDEBAR BAR */}
      <aside className="desktop-sidebar">
        <h1 className="ig-logo" onClick={() => setActiveTab('feed')} style={{cursor:'pointer'}}>
          <FoxLogo /> <span>Coders</span>
        </h1>
        <nav className="sidebar-links">
          <button className={`sidebar-btn ${activeTab === 'feed' ? 'active' : ''}`} onClick={() => setActiveTab('feed')}><HomeIcon /> <span className="label">Home Feed</span></button>
          <button className={`sidebar-btn ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')}><SearchIcon /> <span className="label">Search Engine</span></button>
          <button className={`sidebar-btn ${activeTab === 'create' ? 'active' : ''}`} onClick={() => setActiveTab('create')}><PlusIcon /> <span className="label">Create Post</span></button>
          <button className={`sidebar-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><SettingsIcon /> <span className="label">Settings</span></button>
          <button className={`sidebar-btn ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}><UserIcon /> <span className="label">{currentUser ? 'My Profile' : 'Login'}</span></button>
        </nav>
        {currentUser && <button className="desktop-logout-btn" onClick={handleLogout}>Sign Out</button>}
      </aside>

      {/* MOBILE BAR */}
      <header className="ig-top-nav">
        <h1 className="ig-logo" onClick={() => setActiveTab('feed')}>
          <FoxLogo /> <span>Coders</span>
        </h1>
        {currentUser && <button className="mobile-logout-btn" onClick={handleLogout}>Exit</button>}
      </header>

      {/* RENDER PORTS PORTAL VIEWPORT */}
      <main className="ig-main-viewport">
        
        {/* VIEW 1: MAIN STREAM STREAM FEED */}
        {activeTab === 'feed' && (
          <div className="ig-feed-scroll">
            {loading ? (
              <p className="fallback-notice-label">Querying database rows...</p>
            ) : posts.length === 0 ? (
              <p className="fallback-notice-label">No rows found in SQLite database. Start compiling!</p>
            ) : (
              posts.map(post => <CodeCard key={post.id} post={post} onLike={handleToggleLike} />)
            )}
          </div>
        )}

        {/* VIEW 2: FILTER ARCHITECTURE VIEW */}
        {activeTab === 'search' && (
          <div className="search-panel-wrapper">
            <h2 className="section-title">Search Programs & Profiles</h2>
            <div className="search-input-box-container">
              <input 
                type="text" 
                placeholder="Search keywords, syntax structures, developers..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="database-query-input"
              />
            </div>
            <div className="search-results-output-feed">
              <p className="query-stats-indicator">{filteredPosts.length} indexed program modules found</p>
              {filteredPosts.map(post => <CodeCard key={post.id} post={post} onLike={handleToggleLike} />)}
            </div>
          </div>
        )}

        {/* VIEW 3: INJECT MATRIX SCREEN */}
        {activeTab === 'create' && (
          <div className="ig-create-screen">
            <h2>Compile New Code Block</h2>
            <form onSubmit={handlePublish} className="ig-publish-form">
              <div className="ig-select-wrapper">
                <label>Target Language Context</label>
                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="css">CSS Grid Art</option>
                  <option value="cpp">C++ Compiler</option>
                </select>
              </div>
              <textarea 
                className="ig-editor-textarea" 
                placeholder="Write clear, scalable code modules here..." 
                rows={8} 
                value={codeText} 
                onChange={(e) => setCodeText(e.target.value)} 
              />
              <input 
                type="text" 
                className="ig-caption-input" 
                placeholder="Enter educational program caption descriptions..." 
                value={captionText} 
                onChange={(e) => setCaptionText(e.target.value)} 
              />
              <button type="submit" className="ig-submit-btn">Publish to Core Feed</button>
            </form>
          </div>
        )}

        {/* VIEW 4: CONFIGURATION ADJUST PANEL */}
        {activeTab === 'settings' && (
          <div className="settings-panel-sheet">
            <h2 className="section-title">Account Database Parameters</h2>
            {currentUser ? (
              <form onSubmit={handleUpdateSettings} className="settings-reactive-form">
                <div className="input-field-group">
                  <label>Developer Short Bio Statement</label>
                  <textarea 
                    value={settingsForm.bio} 
                    onChange={(e) => setSettingsForm({ ...settingsForm, bio: e.target.value })}
                    className="settings-text-input"
                  />
                </div>
                <div className="input-field-group">
                  <label>Portfolio Link Website URL</label>
                  <input 
                    type="text" 
                    value={settingsForm.website} 
                    onChange={(e) => setSettingsForm({ ...settingsForm, website: e.target.value })}
                    className="settings-text-input"
                  />
                </div>
                <button type="submit" className="settings-save-btn">Save Environment State</button>
              </form>
            ) : (
              <p className="fallback-notice-label">Please sign into your server profile session matrix to calibrate options.</p>
            )}
          </div>
        )}

        {/* VIEW 5: USER DATA METRIC PORTAL */}
        {activeTab === 'profile' && currentUser && (
          <div className="profile-dashboard-layout">
            <header className="profile-header-bio-container">
              <div className="profile-pfp-avatar-wrap">
                <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${currentUser.username}`} alt="user pfp" />
              </div>
              <div className="profile-numerical-stats-meta">
                <h2 className="profile-handle-tag">@{currentUser.username}</h2>
                <div className="stats-row-grid">
                  <div><strong>{currentUserPosts.length}</strong> posts</div>
                  <div><strong>{currentUserPosts.reduce((acc, current) => acc + (current.likes || 0), 0)}</strong> likes</div>
                </div>
                <div className="profile-textual-bio">
                  <p className="bio-string-para">{currentUser.bio || "No bio statement written yet."}</p>
                  {currentUser.website && <a href={`https://${currentUser.website}`} target="_blank" rel="noreferrer" className="bio-hyperlink-anchor">{currentUser.website}</a>}
                </div>
              </div>
            </header>
            <hr className="profile-delimiter-line" />
            <div className="profile-personal-code-grid-feed">
              <h3 className="grid-feed-heading">Your Program Repositories</h3>
              {currentUserPosts.length === 0 ? (
                <p className="fallback-notice-label">No programs published yet.</p>
              ) : (
                currentUserPosts.map(post => <CodeCard key={post.id} post={post} onLike={handleToggleLike} />)
              )}
            </div>
          </div>
        )}

        {/* VIEW 6: AUTHORIZATION INTERFACE SHIELD */}
        {(!currentUser && (activeTab === 'profile' || activeTab === 'settings')) && (
          <div className="auth-portal-card">
            <div className="auth-header-toggle">
              <button className={`auth-toggle-tab ${authMode === 'login' ? 'active' : ''}`} onClick={() => setAuthMode('login')}>Session Sign In</button>
              <button className={`auth-toggle-tab ${authMode === 'signup' ? 'active' : ''}`} onClick={() => setAuthMode('signup')}>Register Profile</button>
            </div>
            <form onSubmit={handleAuthSubmit} className="auth-submission-form">
              <div className="input-field-group">
                <label>Database Account Username</label>
                <input type="text" required value={authForm.username} onChange={(e) => setAuthForm({ ...authForm, username: e.target.value })} className="auth-data-input" placeholder="e.g., alpha_dev" />
              </div>
              {authMode === 'signup' && (
                <div className="input-field-group">
                  <label>Network Verification Email Address</label>
                  <input type="email" required value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} className="auth-data-input" placeholder="dev@coders.com" />
                </div>
              )}
              <div className="input-field-group">
                <label>Encrypted Master Token Password</label>
                <input type="password" required value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} className="auth-data-input" placeholder="••••••••" />
              </div>
              <button type="submit" className="auth-action-submit-btn">
                {authMode === 'login' ? 'Authenticate System Session' : 'Write User Row to Database'}
              </button>
            </form>
          </div>
        )}

      </main>

      {/* BOTTOM ACTION TRAY NAVIGATION */}
      <nav className="ig-bottom-dock">
        <button className={`dock-tab ${activeTab === 'feed' ? 'active' : ''}`} onClick={() => setActiveTab('feed')}><HomeIcon /> <span className="dock-label">Home</span></button>
        <button className={`dock-tab ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')}><SearchIcon /> <span className="dock-label">Search</span></button>
        <button className={`dock-tab ${activeTab === 'create' ? 'active' : ''}`} onClick={() => setActiveTab('create')}><PlusIcon /> <span className="dock-label">Create</span></button>
        <button className={`dock-tab ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><SettingsIcon /> <span className="dock-label">Options</span></button>
        <button className={`dock-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}><UserIcon /> <span className="dock-label">Profile</span></button>
      </nav>

    </div>
  );
}

export default App;