// ============================================
// PLANORA — Notes Page
// ============================================

import { store } from '../store.js';
import { openModal, closeModal } from '../components/Modal.js';
import { showToast } from '../components/Toast.js';

export function renderNotes() {
  const container = document.createElement('div');
  let activeCategory = 'all';
  let searchQuery = '';

  function render() {
    let notes = store.getNotes(activeCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      notes = notes.filter(n => 
        n.title.toLowerCase().includes(q) || 
        n.body.toLowerCase().includes(q)
      );
    }

    container.innerHTML = `
      <div class="animate-stagger">
        <h2 style="font-size:var(--fs-2xl);font-weight:var(--fw-bold);margin-bottom:var(--sp-4)">📝 Notes</h2>

        <!-- Search -->
        <div class="notes-search">
          <div class="input-group">
            <i data-lucide="search" class="input-icon" style="width:18px;height:18px"></i>
            <input class="input-field has-icon" id="notes-search-input" placeholder="Search notes..." value="${searchQuery}" />
          </div>
        </div>

        <!-- Quick Note -->
        <div class="quick-note-bar">
          <input id="quick-note-input" placeholder="✏️ Quick note..." />
          <button class="btn btn-primary btn-sm" id="quick-note-btn">
            <i data-lucide="plus" style="width:16px;height:16px"></i>
          </button>
        </div>

        <!-- Category Filters -->
        <div class="notes-filters">
          <div class="chips-row">
            <span class="chip ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">All</span>
            <span class="chip ${activeCategory === 'work' ? 'active' : ''}" data-cat="work">💼 Work</span>
            <span class="chip ${activeCategory === 'personal' ? 'active' : ''}" data-cat="personal">🏠 Personal</span>
            <span class="chip ${activeCategory === 'ideas' ? 'active' : ''}" data-cat="ideas">💡 Ideas</span>
          </div>
        </div>

        <!-- Notes Grid -->
        ${notes.length > 0 ? `
          <div class="notes-grid">
            ${notes.map(note => {
              const catClass = `category-${note.category}`;
              const catBadgeClass = `cat-${note.category}`;
              const catLabel = note.category.charAt(0).toUpperCase() + note.category.slice(1);
              const timeAgo = getTimeAgo(note.updatedAt);
              return `
                <div class="note-card ${catClass}" data-note-id="${note.id}">
                  <div class="note-card-title">${note.title}</div>
                  <div class="note-card-body">${note.body.replace(/\n/g, '<br>')}</div>
                  <div class="note-card-footer">
                    <span class="note-card-date">${timeAgo}</span>
                    <span class="note-card-category ${catBadgeClass}">${catLabel}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <div style="font-size: 3rem; margin-bottom: var(--sp-3)">📄</div>
            <div class="empty-state-title">No notes found</div>
            <div class="empty-state-text">${searchQuery ? 'Try a different search term' : 'Create your first note!'}</div>
          </div>
        `}
      </div>

      <!-- FAB -->
      <button class="fab" id="add-note-fab">
        <i data-lucide="plus" style="width:24px;height:24px"></i>
      </button>
    `;

    setTimeout(() => {
      // Search
      container.querySelector('#notes-search-input')?.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
      });

      // Category filter
      container.querySelectorAll('[data-cat]').forEach(chip => {
        chip.addEventListener('click', () => {
          activeCategory = chip.dataset.cat;
          render();
        });
      });

      // Quick note
      container.querySelector('#quick-note-btn')?.addEventListener('click', () => {
        const input = container.querySelector('#quick-note-input');
        const text = input?.value?.trim();
        if (text) {
          store.addNote({ title: text, body: '', category: 'personal' });
          showToast('Quick note saved! ✨', 'success');
          render();
        }
      });

      // Quick note enter
      container.querySelector('#quick-note-input')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          container.querySelector('#quick-note-btn')?.click();
        }
      });

      // Note card click
      container.querySelectorAll('[data-note-id]').forEach(card => {
        card.addEventListener('click', () => {
          const noteId = card.dataset.noteId;
          const note = store.getNotes().find(n => n.id === noteId);
          if (note) openNoteEditor(note, render);
        });
      });

      // FAB
      container.querySelector('#add-note-fab')?.addEventListener('click', () => {
        openNoteEditor(null, render);
      });

      if (window.lucide) window.lucide.createIcons({ nodes: [container] });
    }, 50);
  }

  render();
  return container;
}

function openNoteEditor(existingNote, onSave) {
  const isNew = !existingNote;
  const note = existingNote || { title: '', body: '', category: 'personal' };

  const html = `
    <div class="note-editor">
      <div class="form-group">
        <input class="note-editor-title-input" id="note-title" placeholder="Note title..." value="${escapeHtml(note.title)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Category</label>
        <div class="chips-row">
          <span class="chip ${note.category === 'work' ? 'active' : ''}" data-note-cat="work">💼 Work</span>
          <span class="chip ${note.category === 'personal' ? 'active' : ''}" data-note-cat="personal">🏠 Personal</span>
          <span class="chip ${note.category === 'ideas' ? 'active' : ''}" data-note-cat="ideas">💡 Ideas</span>
        </div>
      </div>
      <div class="note-editor-toolbar">
        <button class="toolbar-btn" data-cmd="bold" title="Bold"><i data-lucide="bold" style="width:16px;height:16px"></i></button>
        <button class="toolbar-btn" data-cmd="italic" title="Italic"><i data-lucide="italic" style="width:16px;height:16px"></i></button>
        <button class="toolbar-btn" data-cmd="insertUnorderedList" title="Bullet List"><i data-lucide="list" style="width:16px;height:16px"></i></button>
        <button class="toolbar-btn" data-cmd="insertOrderedList" title="Numbered List"><i data-lucide="list-ordered" style="width:16px;height:16px"></i></button>
      </div>
      <div class="note-editor-content" contenteditable="true" id="note-body">${note.body.replace(/\n/g, '<br>')}</div>
      <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-4)">
        ${!isNew ? `<button class="btn btn-secondary" id="delete-note-btn" style="flex:1">
          <i data-lucide="trash-2" style="width:16px;height:16px"></i> Delete
        </button>` : ''}
        <button class="btn btn-primary" id="save-note-btn" style="flex:${isNew ? '1' : '2'}">
          <i data-lucide="check" style="width:16px;height:16px"></i> ${isNew ? 'Create Note' : 'Save'}
        </button>
      </div>
    </div>
  `;

  openModal(isNew ? 'New Note' : 'Edit Note', html, {
    onMount: (modal) => {
      let category = note.category;

      // Category chips
      modal.querySelectorAll('[data-note-cat]').forEach(chip => {
        chip.addEventListener('click', () => {
          modal.querySelectorAll('[data-note-cat]').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          category = chip.dataset.noteCat;
        });
      });

      // Toolbar
      modal.querySelectorAll('[data-cmd]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.execCommand(btn.dataset.cmd, false, null);
          modal.querySelector('#note-body')?.focus();
        });
      });

      // Save
      modal.querySelector('#save-note-btn')?.addEventListener('click', () => {
        const title = modal.querySelector('#note-title').value.trim();
        const body = modal.querySelector('#note-body').innerText.trim();
        if (!title && !body) {
          showToast('Please add some content', 'error');
          return;
        }
        if (isNew) {
          store.addNote({ title: title || 'Untitled', body, category });
          showToast('Note created! 📝', 'success');
        } else {
          store.updateNote(note.id, { title: title || 'Untitled', body, category });
          showToast('Note saved!', 'success');
        }
        closeModal();
        onSave();
      });

      // Delete
      modal.querySelector('#delete-note-btn')?.addEventListener('click', () => {
        store.deleteNote(note.id);
        showToast('Note deleted', 'info');
        closeModal();
        onSave();
      });

      // Focus title for new notes
      if (isNew) {
        modal.querySelector('#note-title')?.focus();
      }
    }
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function getTimeAgo(timestamp) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
