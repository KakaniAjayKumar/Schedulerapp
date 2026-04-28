// ============================================
// PLANORA — Schedule Page
// ============================================

import { store } from '../store.js';
import { router } from '../router.js';
import { openModal, closeModal } from '../components/Modal.js';
import { showToast } from '../components/Toast.js';

function getWeekDays(selectedDate) {
  const days = [];
  const date = new Date(selectedDate);
  const dayOfWeek = date.getDay();
  const startOfWeek = new Date(date);
  startOfWeek.setDate(date.getDate() - dayOfWeek);

  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    days.push(d);
  }
  return days;
}

function formatDateStr(date) {
  return date.toISOString().split('T')[0];
}

export function renderSchedule() {
  const container = document.createElement('div');
  
  const today = new Date();
  const todayStr = formatDateStr(today);
  let selectedDate = todayStr;
  
  function render() {
    const weekDays = getWeekDays(selectedDate);
    const selectedTasks = store.getTasks(selectedDate);
    const monthName = new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    // Group tasks by time of day
    const morning = selectedTasks.filter(t => parseInt(t.time) < 12).sort((a,b) => a.time.localeCompare(b.time));
    const afternoon = selectedTasks.filter(t => parseInt(t.time) >= 12 && parseInt(t.time) < 17).sort((a,b) => a.time.localeCompare(b.time));
    const evening = selectedTasks.filter(t => parseInt(t.time) >= 17).sort((a,b) => a.time.localeCompare(b.time));

    // Count tasks with events on each day
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    container.innerHTML = `
      <div class="animate-stagger">
        <!-- Calendar Header -->
        <div class="calendar-header">
          <h2 class="calendar-month">${monthName}</h2>
          <div class="calendar-nav">
            <button class="btn btn-icon btn-ghost" id="cal-prev">
              <i data-lucide="chevron-left" style="width:20px;height:20px"></i>
            </button>
            <button class="btn btn-sm btn-secondary" id="cal-today">Today</button>
            <button class="btn btn-icon btn-ghost" id="cal-next">
              <i data-lucide="chevron-right" style="width:20px;height:20px"></i>
            </button>
          </div>
        </div>

        <!-- Week Strip -->
        <div class="calendar-strip">
          ${weekDays.map(day => {
            const ds = formatDateStr(day);
            const isToday = ds === todayStr;
            const isSelected = ds === selectedDate;
            const hasTasks = store.getTasks(ds).length > 0;
            return `
              <div class="calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}" data-date="${ds}">
                <span class="day-name">${dayNames[day.getDay()]}</span>
                <span class="day-date">${day.getDate()}</span>
                ${hasTasks ? '<span class="day-indicator"></span>' : '<span style="height:4px"></span>'}
              </div>
            `;
          }).join('')}
        </div>

        <!-- AI Suggestion -->
        <div class="ai-suggestion-banner">
          <span class="ai-icon">🤖</span>
          <span class="ai-text">Based on your schedule, consider a break between 3-4 PM</span>
          <span class="ai-action" id="ai-accept">Add Break</span>
        </div>

        <!-- Tasks -->
        ${renderTimeGroup('🌅 Morning', morning)}
        ${renderTimeGroup('☀️ Afternoon', afternoon)}
        ${renderTimeGroup('🌙 Evening', evening)}

        ${selectedTasks.length === 0 ? `
          <div class="empty-state">
            <div style="font-size: 3rem; margin-bottom: var(--sp-3)">📭</div>
            <div class="empty-state-title">No tasks for this day</div>
            <div class="empty-state-text">Tap + to add a new task</div>
          </div>
        ` : ''}
      </div>

      <!-- FAB -->
      <button class="fab" id="add-task-fab">
        <i data-lucide="plus" style="width:24px;height:24px"></i>
      </button>
    `;

    // Events
    setTimeout(() => {
      // Day selection
      container.querySelectorAll('.calendar-day').forEach(el => {
        el.addEventListener('click', () => {
          selectedDate = el.dataset.date;
          render();
        });
      });

      // Nav
      document.getElementById('cal-prev')?.addEventListener('click', () => {
        const d = new Date(selectedDate);
        d.setDate(d.getDate() - 7);
        selectedDate = formatDateStr(d);
        render();
      });

      document.getElementById('cal-next')?.addEventListener('click', () => {
        const d = new Date(selectedDate);
        d.setDate(d.getDate() + 7);
        selectedDate = formatDateStr(d);
        render();
      });

      document.getElementById('cal-today')?.addEventListener('click', () => {
        selectedDate = todayStr;
        render();
      });

      // Task toggle
      container.querySelectorAll('[data-toggle-task]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          store.toggleTask(el.dataset.toggleTask);
          render();
        });
      });

      // Delete task
      container.querySelectorAll('[data-delete-task]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          store.deleteTask(el.dataset.deleteTask);
          showToast('Task deleted', 'success');
          render();
        });
      });

      // AI accept
      document.getElementById('ai-accept')?.addEventListener('click', () => {
        store.addTask({
          title: 'Take a break ☕',
          time: '15:00',
          endTime: '16:00',
          priority: 'low',
          category: 'personal',
          date: selectedDate,
        });
        showToast('Break added to your schedule!', 'success');
        render();
      });

      // FAB
      document.getElementById('add-task-fab')?.addEventListener('click', () => {
        openAddTaskModal(selectedDate, render);
      });

      if (window.lucide) window.lucide.createIcons({ nodes: [container] });
    }, 50);
  }

  render();
  return container;
}

function renderTimeGroup(label, tasks) {
  if (tasks.length === 0) return '';
  return `
    <div class="time-group">
      <div class="time-group-label">${label}</div>
      ${tasks.map(task => `
        <div class="schedule-task-card priority-${task.priority} ${task.completed ? 'completed' : ''}">
          <div class="task-checkbox ${task.completed ? 'checked' : ''} priority-${task.priority}" data-toggle-task="${task.id}" style="margin-top:2px">
            ${task.completed ? '<i data-lucide="check" style="width:14px;height:14px"></i>' : ''}
          </div>
          <div class="schedule-task-time">${task.time}</div>
          <div class="schedule-task-content">
            <div class="schedule-task-title" style="${task.completed ? 'text-decoration:line-through;color:var(--text-tertiary)' : ''}">${task.title}</div>
            <div class="schedule-task-category">${task.category} • ${task.time} - ${task.endTime}</div>
          </div>
          <button class="btn btn-icon btn-ghost" data-delete-task="${task.id}" style="width:32px;height:32px">
            <i data-lucide="trash-2" style="width:14px;height:14px;color:var(--text-tertiary)"></i>
          </button>
        </div>
      `).join('')}
    </div>
  `;
}

function openAddTaskModal(selectedDate, onSave) {
  const html = `
    <div class="form-group">
      <label class="form-label">Task Title</label>
      <input class="input-field" id="task-title-input" placeholder="What needs to be done?" autofocus />
    </div>
    <div class="form-group">
      <div style="display:flex;gap:var(--sp-3)">
        <div style="flex:1">
          <label class="form-label">Start Time</label>
          <input class="input-field" id="task-start-input" type="time" value="09:00" />
        </div>
        <div style="flex:1">
          <label class="form-label">End Time</label>
          <input class="input-field" id="task-end-input" type="time" value="10:00" />
        </div>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Priority</label>
      <div class="priority-selector">
        <div class="priority-option selected high" data-priority="high">🔴 High</div>
        <div class="priority-option medium" data-priority="medium">🟡 Medium</div>
        <div class="priority-option low" data-priority="low">🟢 Low</div>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="select-field" id="task-category-select">
        <option value="work">💼 Work</option>
        <option value="personal">🏠 Personal</option>
        <option value="ideas">💡 Ideas</option>
      </select>
    </div>
    <button class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--sp-2)" id="save-task-btn">
      <i data-lucide="plus" style="width:18px;height:18px"></i>
      Add Task
    </button>
  `;

  openModal('New Task', html, {
    onMount: (modal) => {
      let selectedPriority = 'high';

      modal.querySelectorAll('.priority-option').forEach(opt => {
        opt.addEventListener('click', () => {
          modal.querySelectorAll('.priority-option').forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          selectedPriority = opt.dataset.priority;
        });
      });

      modal.querySelector('#save-task-btn')?.addEventListener('click', () => {
        const title = modal.querySelector('#task-title-input').value.trim();
        if (!title) {
          showToast('Please enter a task title', 'error');
          return;
        }
        const time = modal.querySelector('#task-start-input').value;
        const endTime = modal.querySelector('#task-end-input').value;
        const category = modal.querySelector('#task-category-select').value;

        store.addTask({ title, time, endTime, priority: selectedPriority, category, date: selectedDate });
        showToast('Task added! 🎯', 'success');
        closeModal();
        onSave();
      });
    }
  });
}
