// ============================================
// PLANORA — Modal Component
// ============================================

export function openModal(title, contentHTML, options = {}) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  
  // Close any existing modal
  closeModal();

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'modal-backdrop';
  
  const container = document.createElement('div');
  container.className = 'modal-container';
  container.id = 'modal-container';
  container.innerHTML = `
    <div class="modal-handle"></div>
    <div class="modal-header">
      <h2 class="modal-title">${title}</h2>
      <button class="modal-close" id="modal-close-btn">
        <i data-lucide="x" style="width:18px;height:18px"></i>
      </button>
    </div>
    <div class="modal-body">
      ${typeof contentHTML === 'string' ? contentHTML : ''}
    </div>
  `;

  if (contentHTML instanceof HTMLElement) {
    container.querySelector('.modal-body').innerHTML = '';
    container.querySelector('.modal-body').appendChild(contentHTML);
  }

  root.appendChild(backdrop);
  root.appendChild(container);

  // Close handlers
  backdrop.addEventListener('click', closeModal);
  container.querySelector('#modal-close-btn').addEventListener('click', closeModal);

  if (window.lucide) window.lucide.createIcons({ nodes: [container] });

  // Call onMount callback
  if (options.onMount) {
    setTimeout(() => options.onMount(container), 50);
  }

  return container;
}

export function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  const container = document.getElementById('modal-container');
  
  if (backdrop && container) {
    backdrop.classList.add('modal-closing');
    container.classList.add('modal-closing');
    setTimeout(() => {
      backdrop.remove();
      container.remove();
    }, 250);
  }
}
