// ============================================
// PLANORA — Profile Page
// ============================================

import { store } from '../store.js';
import { themeManager } from '../theme.js';
import { renderHeader } from '../components/Header.js';
import { showToast } from '../components/Toast.js';

export function renderProfile() {
  const container = document.createElement('div');
  const user = store.getUser();
  const completedCount = store.getCompletedCount();
  const notesCount = store.getNotesCount();
  const maxStreak = store.getHabitStreak();

  // Weekly productivity data (mock)
  const weeklyData = [
    { day: 'Mon', value: 75 },
    { day: 'Tue', value: 88 },
    { day: 'Wed', value: 62 },
    { day: 'Thu', value: 95 },
    { day: 'Fri', value: 70 },
    { day: 'Sat', value: 45 },
    { day: 'Sun', value: 30 },
  ];
  const maxValue = Math.max(...weeklyData.map(d => d.value));

  // AI chat messages
  const chatMessages = store.getChatMessages();

  container.innerHTML = `
    <div class="animate-stagger">
      <!-- Profile Header -->
      <div class="profile-header-card">
        <div class="avatar avatar-xl" style="margin:0 auto">${user.avatar}</div>
        <div class="profile-name">${user.name}</div>
        <div class="profile-email">${user.email}</div>
        <div class="profile-stats-row">
          <div class="profile-stat">
            <div class="profile-stat-value">${completedCount}</div>
            <div class="profile-stat-label">Completed</div>
          </div>
          <div class="profile-stat">
            <div class="profile-stat-value">${notesCount}</div>
            <div class="profile-stat-label">Notes</div>
          </div>
          <div class="profile-stat">
            <div class="profile-stat-value">${maxStreak}🔥</div>
            <div class="profile-stat-label">Best Streak</div>
          </div>
        </div>
      </div>

      <!-- Weekly Insights -->
      <div class="glass-card no-hover" style="margin-bottom:var(--sp-4)">
        <div class="section-header" style="margin-bottom:0">
          <span class="section-title">📊 Weekly Productivity</span>
          <span class="badge badge-success">This Week</span>
        </div>
        <div class="weekly-chart">
          ${weeklyData.map(d => `
            <div class="chart-bar-container">
              <div class="chart-bar" style="height: ${(d.value / maxValue) * 100}%"></div>
              <span class="chart-bar-label">${d.day}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- AI Assistant -->
      <div class="section-header">
        <span class="section-title">🤖 AI Assistant</span>
      </div>
      <div class="ai-chat-section">
        <div class="ai-chat-messages" id="chat-messages">
          ${chatMessages.map(msg => `
            <div class="chat-message ${msg.role}">
              <div class="chat-avatar">${msg.role === 'ai' ? '🤖' : '👤'}</div>
              <div class="chat-bubble">${msg.text}</div>
            </div>
          `).join('')}
        </div>
        <div class="ai-chat-input">
          <input id="chat-input" placeholder="Ask me anything..." />
          <button id="chat-send-btn">
            <i data-lucide="send" style="width:18px;height:18px"></i>
          </button>
        </div>
      </div>

      <!-- Settings -->
      <div style="margin-top:var(--sp-4)">
        <div class="section-header">
          <span class="section-title">⚙️ Settings</span>
        </div>

        <div class="settings-group">
          <div class="settings-group-title">Appearance</div>
          <div class="settings-item" id="theme-setting">
            <div class="settings-item-icon">
              <i data-lucide="${themeManager.isDark() ? 'moon' : 'sun'}" style="width:18px;height:18px"></i>
            </div>
            <div class="settings-item-content">
              <div class="settings-item-label">Dark Mode</div>
              <div class="settings-item-desc">${themeManager.isDark() ? 'Currently on' : 'Currently off'}</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" ${themeManager.isDark() ? 'checked' : ''} id="theme-switch" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div class="settings-group">
          <div class="settings-group-title">Preferences</div>
          <div class="settings-item">
            <div class="settings-item-icon">
              <i data-lucide="bell" style="width:18px;height:18px"></i>
            </div>
            <div class="settings-item-content">
              <div class="settings-item-label">Notifications</div>
              <div class="settings-item-desc">Reminders & alerts</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-item">
            <div class="settings-item-icon">
              <i data-lucide="map-pin" style="width:18px;height:18px"></i>
            </div>
            <div class="settings-item-content">
              <div class="settings-item-label">Location Access</div>
              <div class="settings-item-desc">For nearby suggestions</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-item">
            <div class="settings-item-icon">
              <i data-lucide="calendar" style="width:18px;height:18px"></i>
            </div>
            <div class="settings-item-content">
              <div class="settings-item-label">Default Calendar View</div>
              <div class="settings-item-desc">Week view</div>
            </div>
            <div class="settings-item-action">
              <i data-lucide="chevron-right" style="width:18px;height:18px"></i>
            </div>
          </div>
        </div>

        <div class="settings-group">
          <div class="settings-group-title">About</div>
          <div class="settings-item">
            <div class="settings-item-icon">
              <i data-lucide="info" style="width:18px;height:18px"></i>
            </div>
            <div class="settings-item-content">
              <div class="settings-item-label">Planora</div>
              <div class="settings-item-desc">Version 1.0.0 • Made with ❤️</div>
            </div>
          </div>
        </div>

        <!-- Sign Out -->
        <div class="settings-group">
          <div class="settings-item" id="logout-btn" style="justify-content:center;cursor:pointer">
            <div class="settings-item-icon" style="background:var(--accent-coral-glow);color:var(--accent-coral)">
              <i data-lucide="log-out" style="width:18px;height:18px"></i>
            </div>
            <div class="settings-item-content">
              <div class="settings-item-label" style="color:var(--accent-coral)">Sign Out</div>
              <div class="settings-item-desc">${user.email}</div>
            </div>
            <div class="settings-item-action" style="color:var(--accent-coral)">
              <i data-lucide="chevron-right" style="width:18px;height:18px"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    // Theme toggle
    document.getElementById('theme-switch')?.addEventListener('change', () => {
      themeManager.toggle();
      renderHeader();
      // Re-render profile to update theme switch state
      const pageContent = document.getElementById('page-content');
      if (pageContent) {
        pageContent.innerHTML = '';
        pageContent.appendChild(renderProfile());
      }
      if (window.lucide) window.lucide.createIcons();
    });

    // AI Chat
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatContainer = document.getElementById('chat-messages');

    function sendMessage() {
      const text = chatInput?.value?.trim();
      if (!text) return;

      // Add user message
      store.addChatMessage({ role: 'user', text });
      
      // Add to DOM immediately
      const userMsg = document.createElement('div');
      userMsg.className = 'chat-message user';
      userMsg.innerHTML = `
        <div class="chat-avatar">👤</div>
        <div class="chat-bubble">${text}</div>
      `;
      chatContainer?.appendChild(userMsg);
      chatInput.value = '';

      // Typing indicator
      const typingMsg = document.createElement('div');
      typingMsg.className = 'chat-message ai';
      typingMsg.innerHTML = `
        <div class="chat-avatar">🤖</div>
        <div class="chat-bubble">
          <div class="typing-indicator"><span></span><span></span><span></span></div>
        </div>
      `;
      chatContainer?.appendChild(typingMsg);
      chatContainer?.scrollTo(0, chatContainer.scrollHeight);

      // Simulate AI response
      setTimeout(() => {
        typingMsg.remove();
        const aiResponse = getAIResponse(text);
        store.addChatMessage({ role: 'ai', text: aiResponse });
        
        const aiMsg = document.createElement('div');
        aiMsg.className = 'chat-message ai';
        aiMsg.innerHTML = `
          <div class="chat-avatar">🤖</div>
          <div class="chat-bubble">${aiResponse}</div>
        `;
        chatContainer?.appendChild(aiMsg);
        chatContainer?.scrollTo(0, chatContainer.scrollHeight);
      }, 1200 + Math.random() * 800);
    }

    chatSendBtn?.addEventListener('click', sendMessage);
    chatInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendMessage();
    });

    // Logout button
    document.getElementById('logout-btn')?.addEventListener('click', () => {
      if (window.planoraLogout) {
        window.planoraLogout();
      }
    });

    if (window.lucide) window.lucide.createIcons({ nodes: [container] });
  }, 50);

  return container;
}

function getAIResponse(input) {
  const lower = input.toLowerCase();
  
  if (lower.includes('plan') || lower.includes('schedule') || lower.includes('today')) {
    return "Based on your current schedule, I'd suggest: Complete your high-priority tasks in the morning for peak focus, take a 15-min break at 3 PM, and tackle lighter tasks in the evening. Would you like me to rearrange anything? 📅";
  }
  if (lower.includes('food') || lower.includes('lunch') || lower.includes('eat') || lower.includes('hungry')) {
    return "I see there are some great options nearby! 🍽️ The Spice Garden (4.7⭐, 1.2km) has amazing reviews today. Green Bowl is closer if you want something healthy. Want me to recommend based on your mood?";
  }
  if (lower.includes('place') || lower.includes('visit') || lower.includes('explore') || lower.includes('go')) {
    return "Here are today's top picks: 🏛️ City Art Museum has a new exhibition, 🌺 Botanical Gardens is perfect in this weather, and 🎬 Lakeside Cinema has new releases. What interests you most?";
  }
  if (lower.includes('task') || lower.includes('todo') || lower.includes('add')) {
    return "Sure! You can add a new task from the Schedule page. Some suggestions based on your patterns: You usually do creative work best in the morning and meetings in the afternoon. Shall I suggest a time? ⏰";
  }
  if (lower.includes('habit') || lower.includes('streak')) {
    return "Great progress! 🔥 Your reading streak is the longest at 21 days. Meditation is at 12 days. Tip: Try 'stacking' habits - meditate right after your morning coffee for better consistency!";
  }
  if (lower.includes('productivity') || lower.includes('score') || lower.includes('how am i')) {
    return "Your productivity has been trending up! 📈 This week you're averaging 72% task completion, up from 65% last week. Your peak performance day was Thursday at 95%. Keep up the great work!";
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return "Hey there! 👋 How can I help you today? I can help with planning your day, suggesting tasks, recommending places, or optimizing your schedule!";
  }
  if (lower.includes('weather')) {
    return "Currently it's 24°C and partly cloudy ⛅. Great weather for outdoor activities! The Botanical Gardens would be perfect for a visit today. Want me to add it to your schedule?";
  }
  
  return "That's a great question! 🤔 I'm still learning, but I can help you with: planning your day 📅, finding places nearby 📍, food recommendations 🍕, habit tracking 🔥, and productivity insights 📊. What would you like help with?";
}
