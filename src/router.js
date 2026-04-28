// ============================================
// PLANORA — SPA Router (hash-based)
// ============================================

class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.container = null;
    window.addEventListener('hashchange', () => this.handleRoute());
  }

  init(container) {
    this.container = container;
    this.handleRoute();
  }

  register(path, handler) {
    this.routes[path] = handler;
  }

  navigate(path) {
    window.location.hash = path;
  }

  getCurrentRoute() {
    return window.location.hash.slice(1) || '/home';
  }

  async handleRoute() {
    const path = this.getCurrentRoute();
    const handler = this.routes[path] || this.routes['/home'];
    
    if (!this.container || !handler) return;

    // Page exit animation
    if (this.currentRoute) {
      this.container.classList.add('page-exit');
      await new Promise(r => setTimeout(r, 120));
      this.container.classList.remove('page-exit');
    }

    // Render new page
    this.container.innerHTML = '';
    const content = handler();
    if (typeof content === 'string') {
      this.container.innerHTML = content;
    } else if (content instanceof HTMLElement) {
      this.container.appendChild(content);
    }

    // Page enter animation
    this.container.classList.add('page-enter');
    setTimeout(() => {
      this.container.classList.remove('page-enter');
    }, 450);

    this.currentRoute = path;

    // Update active nav
    document.querySelectorAll('.nav-item').forEach(item => {
      const href = item.dataset.route;
      item.classList.toggle('active', href === path);
    });

    // Re-create lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Scroll to top
    this.container.scrollTo?.(0, 0);
    window.scrollTo(0, 0);
  }
}

export const router = new Router();
