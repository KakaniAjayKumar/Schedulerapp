// ============================================
// PLANORA — Main Entry Point
// ============================================

// Styles
import './styles/index.css';
import './styles/components.css';
import './styles/animations.css';
import './styles/pages.css';
import './styles/auth.css';

// Core modules
import { router } from './router.js';
import { themeManager } from './theme.js';
import { store } from './store.js';
import { onAuthChange, logout, getCurrentUser } from './firebase.js';

// Components
import { renderHeader } from './components/Header.js';
import { renderBottomNav } from './components/BottomNav.js';
import { showToast } from './components/Toast.js';

// Pages
import { renderHome } from './pages/Home.js';
import { renderSchedule } from './pages/Schedule.js';
import { renderNotes } from './pages/Notes.js';
import { renderExplore } from './pages/Explore.js';
import { renderProfile } from './pages/Profile.js';
import { renderAuth } from './pages/Auth.js';

// ---- App State ----
let appInitialized = false;

// ---- Show Loading Screen ----
function showLoading() {
  const app = document.getElementById('app');
  const header = document.getElementById('app-header');
  const nav = document.getElementById('bottom-nav');
  const content = document.getElementById('page-content');
  
  if (header) header.innerHTML = '';
  if (nav) nav.innerHTML = '';
  if (nav) nav.className = '';
  if (content) content.innerHTML = '';
  if (content) content.className = 'page-content';
  
  content.innerHTML = `
    <div class="auth-loading-overlay" style="position:relative;min-height:80vh">
      <div class="auth-loading-spinner"></div>
      <div class="auth-loading-text">Loading Planora...</div>
    </div>
  `;
}

// ---- Show Auth Screen ----
function showAuth() {
  const app = document.getElementById('app');
  const header = document.getElementById('app-header');
  const nav = document.getElementById('bottom-nav');
  const content = document.getElementById('page-content');

  // Hide header and nav
  if (header) header.innerHTML = '';
  if (nav) nav.innerHTML = '';
  if (nav) nav.className = '';
  if (content) content.className = '';

  // Render auth page
  content.innerHTML = '';
  const authPage = renderAuth((user) => {
    // Auth success callback
    showMainApp();
  });
  content.appendChild(authPage);

  if (window.lucide) window.lucide.createIcons();
}

// ---- Show Main App ----
function showMainApp() {
  const content = document.getElementById('page-content');
  if (content) content.className = 'page-content';

  // Render persistent UI
  renderHeader();
  renderBottomNav();

  // Register routes
  router.register('/home', renderHome);
  router.register('/schedule', renderSchedule);
  router.register('/notes', renderNotes);
  router.register('/explore', renderExplore);
  router.register('/profile', renderProfile);

  // Initialize router
  const pageContent = document.getElementById('page-content');
  router.init(pageContent);

  // Update bottom nav on route change
  window.addEventListener('hashchange', () => {
    renderBottomNav();
  });

  // Default route
  if (!window.location.hash || window.location.hash === '#/') {
    window.location.hash = '#/home';
  }

  appInitialized = true;
  console.log('🚀 Planora initialized!');
}

// ---- Initialize App ----
function initApp() {
  // Initialize theme
  themeManager.apply();

  // Show loading while checking auth state
  showLoading();

  // Listen for auth state changes
  onAuthChange((user) => {
    if (user) {
      // User is signed in — update store and show app
      store.data.user = {
        name: user.displayName || user.email.split('@')[0],
        email: user.email,
        avatar: (user.displayName || user.email)[0].toUpperCase(),
        uid: user.uid,
        photoURL: user.photoURL || null,
      };
      store.save();

      if (!appInitialized) {
        showMainApp();
      }
    } else {
      // User is signed out — show auth screen
      appInitialized = false;
      showAuth();
    }
  });
}

// ---- Export logout for Profile page ----
window.planoraLogout = async () => {
  const result = await logout();
  if (result.success) {
    appInitialized = false;
    window.location.hash = '';
    showToast('Signed out successfully', 'info');
    // Auth state listener will handle showing login screen
  }
};

// Wait for DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
