// ============================================
// PLANORA — Header Component
// ============================================

import { themeManager } from '../theme.js';

export function renderHeader() {
  const header = document.getElementById('app-header');
  if (!header) return;

  const hour = new Date().getHours();
  let greeting = 'Good Evening';
  let emoji = '🌙';
  if (hour >= 5 && hour < 12) { greeting = 'Good Morning'; emoji = '☀️'; }
  else if (hour >= 12 && hour < 17) { greeting = 'Good Afternoon'; emoji = '🌤️'; }

  header.innerHTML = `
    <div class="app-header">
      <div class="header-left">
        <span class="header-greeting">${emoji} ${greeting}</span>
        <span class="header-title">Planora</span>
      </div>
      <div class="header-right">
        <button class="header-icon-btn" id="notif-btn" title="Notifications">
          <i data-lucide="bell" style="width:20px;height:20px"></i>
          <span class="notification-dot"></span>
        </button>
        <button class="header-icon-btn" id="theme-toggle-btn" title="Toggle theme">
          <i data-lucide="${themeManager.isDark() ? 'sun' : 'moon'}" style="width:20px;height:20px" class="theme-toggle-icon"></i>
        </button>
      </div>
    </div>
  `;

  // Theme toggle
  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    themeManager.toggle();
    renderHeader();
    if (window.lucide) window.lucide.createIcons();
  });

  if (window.lucide) window.lucide.createIcons({ nodes: [header] });
}
