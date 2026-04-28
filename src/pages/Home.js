// ============================================
// PLANORA — Home Page (Dashboard)
// ============================================

import { store } from '../store.js';
import { router } from '../router.js';

export function renderHome() {
  const container = document.createElement('div');
  container.className = 'animate-stagger';
  
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const hour = today.getHours();
  
  const user = store.getUser();
  const todayTasks = store.getTasksToday();
  const upcomingTasks = todayTasks.filter(t => !t.completed).slice(0, 3);
  const habits = store.getHabits();
  const score = store.getProductivityScore();
  const completedCount = store.getCompletedCount();
  const notesCount = store.getNotesCount();
  const maxStreak = store.getHabitStreak();

  // Weather mock
  const weatherData = { temp: '24°C', desc: 'Partly Cloudy', icon: '⛅' };

  // Lunch time check (12-14)
  const isLunchTime = hour >= 12 && hour < 14;

  // AI insights
  const insights = [
    `You have <strong>${todayTasks.length} tasks</strong> today. ${upcomingTasks.length > 0 ? `Next up: "${upcomingTasks[0]?.title}"` : 'All caught up!'}`,
    `Great streak! You've been consistent with reading for <strong>${habits.find(h=>h.name==='Reading')?.streak || 0} days</strong>. Keep it up! 📚`,
    `Based on your schedule, you have a free slot at <strong>3:00 PM</strong>. Perfect for a quick walk! 🚶`,
  ];
  const randomInsight = insights[Math.floor(Math.random() * insights.length)];

  container.innerHTML = `
    <!-- Welcome Card -->
    <div class="welcome-card">
      <div class="welcome-date">${dateStr}</div>
      <div class="welcome-greeting">Hello, <span>${user.name}</span> 👋</div>
      <div class="welcome-subtitle">Let's make today productive!</div>
      <div class="welcome-weather">
        <span class="weather-icon">${weatherData.icon}</span>
        <span class="weather-temp">${weatherData.temp}</span>
        <span class="weather-desc">${weatherData.desc}</span>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="home-grid" style="margin-top: var(--sp-4)">
      <div class="stat-card" id="stat-tasks">
        <div class="stat-card-icon icon-purple">
          <i data-lucide="check-square" style="width:18px;height:18px"></i>
        </div>
        <div class="stat-card-value">${todayTasks.length}</div>
        <div class="stat-card-label">Tasks Today</div>
      </div>

      <div class="stat-card" id="stat-score">
        <div class="stat-card-icon icon-green">
          <i data-lucide="trending-up" style="width:18px;height:18px"></i>
        </div>
        <div class="stat-card-value">${score}%</div>
        <div class="stat-card-label">Productivity</div>
      </div>

      <div class="stat-card" id="stat-notes">
        <div class="stat-card-icon icon-cyan">
          <i data-lucide="file-text" style="width:18px;height:18px"></i>
        </div>
        <div class="stat-card-value">${notesCount}</div>
        <div class="stat-card-label">Notes</div>
      </div>

      <div class="stat-card" id="stat-streak">
        <div class="stat-card-icon icon-amber">
          <i data-lucide="flame" style="width:18px;height:18px"></i>
        </div>
        <div class="stat-card-value">${maxStreak}</div>
        <div class="stat-card-label">Best Streak</div>
      </div>
    </div>

    <!-- AI Insight -->
    <div class="ai-insight-card" style="margin-top: var(--sp-4)">
      <div class="ai-insight-icon">
        <i data-lucide="sparkles" style="width:18px;height:18px"></i>
      </div>
      <div class="ai-insight-text">${randomInsight}</div>
    </div>

    <!-- Today's Tasks -->
    <div style="margin-top: var(--sp-5)">
      <div class="section-header">
        <span class="section-title">📋 Today's Tasks</span>
        <span class="section-action" id="see-all-tasks">See All</span>
      </div>
      <div class="glass-card no-hover" style="padding: var(--sp-2)">
        ${upcomingTasks.length > 0 ? upcomingTasks.map(task => `
          <div class="task-preview-item" data-task-id="${task.id}">
            <div class="task-checkbox ${task.completed ? 'checked' : ''} priority-${task.priority}" data-task-toggle="${task.id}">
              ${task.completed ? '<i data-lucide="check" style="width:14px;height:14px"></i>' : ''}
            </div>
            <div class="task-info">
              <div class="task-name ${task.completed ? 'completed' : ''}">${task.title}</div>
              <div class="task-time">${task.time} - ${task.endTime}</div>
            </div>
            <div class="task-priority-dot ${task.priority}"></div>
          </div>
        `).join('') : `
          <div class="empty-state" style="padding: var(--sp-4)">
            <div style="font-size: 2rem; margin-bottom: var(--sp-2)">🎉</div>
            <div class="empty-state-title">All done!</div>
            <div class="empty-state-text">No pending tasks for today</div>
          </div>
        `}
      </div>
    </div>

    <!-- Habits -->
    <div style="margin-top: var(--sp-5)">
      <div class="section-header">
        <span class="section-title">🔥 Today's Habits</span>
      </div>
      <div class="glass-card no-hover">
        ${habits.map(habit => `
          <div class="habit-mini">
            <span class="habit-mini-icon">${habit.icon}</span>
            <div class="habit-mini-info">
              <div class="habit-mini-name">${habit.name}</div>
              <div class="habit-mini-streak">${habit.streak} day streak • ${habit.goal}</div>
            </div>
            <div class="habit-mini-check ${habit.todayDone ? 'done' : ''}" data-habit-id="${habit.id}">
              ${habit.todayDone ? '<i data-lucide="check" style="width:14px;height:14px"></i>' : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    ${isLunchTime ? `
    <!-- Lunch Suggestions -->
    <div style="margin-top: var(--sp-5)">
      <div class="food-suggestion">
        <div class="food-suggestion-header">
          <span style="font-size: 1.4rem">🍽️</span>
          <div>
            <div class="food-suggestion-title">Lunch Time!</div>
            <div class="food-suggestion-subtitle">Here are some nearby options</div>
          </div>
        </div>
        <div class="h-scroll">
          ${store.getPlaces().slice(0, 4).map(place => `
            <div class="place-card">
              <div class="place-card-image">${place.emoji}</div>
              <div class="place-card-body">
                <div class="place-card-name">${place.name}</div>
                <div class="place-card-info">
                  <span class="place-card-rating">⭐ ${place.rating}</span>
                  <span class="place-card-distance">${place.distance}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
    ` : ''}

    <!-- Quick Explore -->
    <div style="margin-top: var(--sp-5)">
      <div class="section-header">
        <span class="section-title">🌍 Quick Explore</span>
        <span class="section-action" id="see-all-explore">View All</span>
      </div>
      <div class="h-scroll">
        ${store.getAttractions().slice(0, 4).map(a => `
          <div class="place-card">
            <div class="place-card-image">${a.emoji}</div>
            <div class="place-card-body">
              <div class="place-card-name">${a.name}</div>
              <div class="place-card-info">
                <span class="place-card-rating">⭐ ${a.rating}</span>
                <span class="place-card-distance">${a.distance}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Event listeners
  setTimeout(() => {
    // Task toggle
    container.querySelectorAll('[data-task-toggle]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = el.dataset.taskToggle;
        store.toggleTask(id);
        router.handleRoute(); // re-render
      });
    });

    // Habit toggle
    container.querySelectorAll('[data-habit-id]').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.habitId;
        store.toggleHabit(id);
        router.handleRoute();
      });
    });

    // Navigation links
    document.getElementById('see-all-tasks')?.addEventListener('click', () => router.navigate('/schedule'));
    document.getElementById('see-all-explore')?.addEventListener('click', () => router.navigate('/explore'));

    // Stat card clicks
    document.getElementById('stat-tasks')?.addEventListener('click', () => router.navigate('/schedule'));
    document.getElementById('stat-notes')?.addEventListener('click', () => router.navigate('/notes'));
  }, 50);

  return container;
}
