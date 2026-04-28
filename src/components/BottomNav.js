// ============================================
// PLANORA — Bottom Navigation Component
// ============================================

import { router } from '../router.js';

const navItems = [
  { route: '/home', icon: 'home', label: 'Home' },
  { route: '/schedule', icon: 'calendar', label: 'Schedule' },
  { route: '/notes', icon: 'file-text', label: 'Notes' },
  { route: '/explore', icon: 'compass', label: 'Explore' },
  { route: '/profile', icon: 'user', label: 'Profile' },
];

export function renderBottomNav() {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;

  const currentRoute = router.getCurrentRoute();

  nav.className = 'bottom-nav';
  nav.innerHTML = navItems.map(item => `
    <button class="nav-item ${currentRoute === item.route ? 'active' : ''}" data-route="${item.route}" id="nav-${item.label.toLowerCase()}">
      <i data-lucide="${item.icon}" class="nav-item-icon"></i>
      <span class="nav-item-label">${item.label}</span>
    </button>
  `).join('');

  // Click handlers
  nav.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const route = btn.dataset.route;
      router.navigate(route);
      // Update active state immediately for instant feedback
      nav.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  if (window.lucide) window.lucide.createIcons({ nodes: [nav] });
}
