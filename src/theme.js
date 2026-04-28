// ============================================
// PLANORA — Theme Manager
// ============================================

export class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('planora-theme') || this.getSystemPreference();
    this.apply();
  }

  getSystemPreference() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  apply() {
    document.documentElement.setAttribute('data-theme', this.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = this.theme === 'dark' ? '#0a0a14' : '#f5f5fa';
    }
  }

  toggle() {
    document.documentElement.classList.add('theme-transitioning');
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('planora-theme', this.theme);
    this.apply();
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 500);
  }

  isDark() {
    return this.theme === 'dark';
  }
}

export const themeManager = new ThemeManager();
