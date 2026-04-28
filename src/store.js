// ============================================
// PLANORA — Central Store (localStorage backed)
// ============================================

const STORE_KEY = 'planora-data';

const defaultData = {
  user: {
    name: 'Alex',
    email: 'alex@planora.ai',
    avatar: 'A'
  },
  tasks: [
    { id: '1', title: 'Team standup meeting', time: '09:00', endTime: '09:30', priority: 'high', category: 'work', completed: false, date: getTodayStr() },
    { id: '2', title: 'Review design mockups', time: '10:30', endTime: '11:30', priority: 'medium', category: 'work', completed: false, date: getTodayStr() },
    { id: '3', title: 'Lunch with Sarah', time: '12:30', endTime: '13:30', priority: 'low', category: 'personal', completed: false, date: getTodayStr() },
    { id: '4', title: 'Work on API integration', time: '14:00', endTime: '16:00', priority: 'high', category: 'work', completed: false, date: getTodayStr() },
    { id: '5', title: 'Gym workout', time: '17:30', endTime: '18:30', priority: 'medium', category: 'personal', completed: false, date: getTodayStr() },
    { id: '6', title: 'Read chapter 5 of "Atomic Habits"', time: '20:00', endTime: '21:00', priority: 'low', category: 'personal', completed: false, date: getTodayStr() },
    { id: '7', title: 'Prepare presentation slides', time: '11:00', endTime: '12:00', priority: 'high', category: 'work', completed: false, date: getTomorrowStr() },
    { id: '8', title: 'Dentist appointment', time: '15:00', endTime: '16:00', priority: 'medium', category: 'personal', completed: false, date: getTomorrowStr() },
  ],
  notes: [
    { id: 'n1', title: 'Project Roadmap Q2', body: 'Focus areas:\n• Redesign user onboarding\n• Implement analytics dashboard\n• Mobile app v2 launch\n• API performance optimization', category: 'work', createdAt: Date.now() - 86400000, updatedAt: Date.now() - 3600000 },
    { id: 'n2', title: 'Book Recommendations', body: '1. Atomic Habits - James Clear\n2. Deep Work - Cal Newport\n3. The Design of Everyday Things\n4. Thinking, Fast and Slow', category: 'personal', createdAt: Date.now() - 172800000, updatedAt: Date.now() - 86400000 },
    { id: 'n3', title: 'App Feature Ideas', body: '• Voice command integration\n• Smart calendar suggestions\n• Collaborative scheduling\n• Weekly productivity reports\n• Focus mode with ambient sounds', category: 'ideas', createdAt: Date.now() - 259200000, updatedAt: Date.now() - 172800000 },
    { id: 'n4', title: 'Meeting Notes - Sprint Review', body: 'Key decisions:\n- Move to weekly releases\n- Prioritize bug fixes over new features\n- Hire 2 more engineers\n\nAction items assigned to team leads.', category: 'work', createdAt: Date.now() - 345600000, updatedAt: Date.now() - 259200000 },
    { id: 'n5', title: 'Weekend Trip Planning', body: 'Possible destinations:\n• Mountain retreat (3hr drive)\n• Beach resort (2hr flight)\n• City exploration (nearby)\n\nBudget: ~$500 per person', category: 'personal', createdAt: Date.now() - 432000000, updatedAt: Date.now() - 345600000 },
    { id: 'n6', title: 'Startup Concept: EcoTrack', body: 'Carbon footprint tracking app\n\nFeatures:\n• Daily carbon score\n• Sustainable alternatives\n• Community challenges\n• Impact leaderboard', category: 'ideas', createdAt: Date.now() - 518400000, updatedAt: Date.now() - 432000000 },
  ],
  habits: [
    { id: 'h1', name: 'Meditation', icon: '🧘', streak: 12, todayDone: false, goal: 'Daily 15min' },
    { id: 'h2', name: 'Exercise', icon: '💪', streak: 8, todayDone: false, goal: '5x per week' },
    { id: 'h3', name: 'Reading', icon: '📚', streak: 21, todayDone: true, goal: '30min daily' },
    { id: 'h4', name: 'Water Intake', icon: '💧', streak: 5, todayDone: false, goal: '8 glasses' },
  ],
  places: [
    { id: 'p1', name: 'Central Park Café', type: 'cafe', rating: 4.5, distance: '0.3 km', emoji: '☕', cuisine: 'Coffee & Pastries', deliveryTime: '15 min', priceRange: '$$' },
    { id: 'p2', name: 'The Spice Garden', type: 'restaurant', rating: 4.7, distance: '1.2 km', emoji: '🍛', cuisine: 'Indian', deliveryTime: '25 min', priceRange: '$$' },
    { id: 'p3', name: 'Sushi Master', type: 'restaurant', rating: 4.3, distance: '0.8 km', emoji: '🍣', cuisine: 'Japanese', deliveryTime: '20 min', priceRange: '$$$' },
    { id: 'p4', name: 'Green Bowl', type: 'restaurant', rating: 4.6, distance: '0.5 km', emoji: '🥗', cuisine: 'Healthy / Salads', deliveryTime: '15 min', priceRange: '$$' },
    { id: 'p5', name: 'Pizza Paradise', type: 'restaurant', rating: 4.4, distance: '1.5 km', emoji: '🍕', cuisine: 'Italian', deliveryTime: '30 min', priceRange: '$$' },
    { id: 'p6', name: 'Burger Barn', type: 'restaurant', rating: 4.2, distance: '0.7 km', emoji: '🍔', cuisine: 'American', deliveryTime: '20 min', priceRange: '$' },
    { id: 'p7', name: 'Dragon Wok', type: 'restaurant', rating: 4.5, distance: '1.0 km', emoji: '🥡', cuisine: 'Chinese', deliveryTime: '22 min', priceRange: '$$' },
    { id: 'p8', name: 'Taco Fiesta', type: 'restaurant', rating: 4.3, distance: '0.9 km', emoji: '🌮', cuisine: 'Mexican', deliveryTime: '18 min', priceRange: '$' },
  ],
  attractions: [
    { id: 'a1', name: 'City Art Museum', emoji: '🎨', rating: 4.8, distance: '2.5 km', category: 'culture' },
    { id: 'a2', name: 'Botanical Gardens', emoji: '🌺', rating: 4.6, distance: '3.0 km', category: 'nature' },
    { id: 'a3', name: 'Skyline Tower', emoji: '🏙️', rating: 4.7, distance: '1.8 km', category: 'landmark' },
    { id: 'a4', name: 'Innovation Hub', emoji: '💡', rating: 4.4, distance: '1.2 km', category: 'workspace' },
    { id: 'a5', name: 'Lakeside Cinema', emoji: '🎬', rating: 4.5, distance: '2.0 km', category: 'entertainment' },
    { id: 'a6', name: 'The Fitness Zone', emoji: '🏋️', rating: 4.3, distance: '0.6 km', category: 'fitness' },
  ],
  chatMessages: [
    { id: 'c1', role: 'ai', text: "Hey there! 👋 I'm your AI assistant. I can help you plan your day, suggest tasks, recommend places, and optimize your schedule. What would you like to do?" },
  ],
  preferences: {
    defaultCalendarView: 'week',
    notifications: true,
    locationAccess: true,
  }
};

function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function getTomorrowStr() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

class Store {
  constructor() {
    this.data = this.load();
    this.listeners = [];
  }

  load() {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Update dates for tasks to today if they're old
        const today = getTodayStr();
        const tomorrow = getTomorrowStr();
        if (parsed.tasks && parsed.tasks.length > 0) {
          const taskDates = parsed.tasks.map(t => t.date);
          const hasToday = taskDates.includes(today);
          if (!hasToday) {
            // Reset task dates to today/tomorrow
            parsed.tasks.forEach((task, i) => {
              task.date = i < 6 ? today : tomorrow;
              task.completed = false;
            });
          }
        }
        // Merge with defaults for any missing keys
        return { ...defaultData, ...parsed };
      }
      return { ...defaultData };
    } catch {
      return { ...defaultData };
    }
  }

  save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
    this.notify();
  }

  subscribe(fn) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn(this.data));
  }

  // --- Tasks ---
  getTasks(date) {
    if (date) return this.data.tasks.filter(t => t.date === date);
    return this.data.tasks;
  }

  getTasksToday() {
    return this.getTasks(getTodayStr());
  }

  addTask(task) {
    task.id = 't' + Date.now();
    task.completed = false;
    if (!task.date) task.date = getTodayStr();
    this.data.tasks.unshift(task);
    this.save();
    return task;
  }

  toggleTask(id) {
    const task = this.data.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
    }
    return task;
  }

  deleteTask(id) {
    this.data.tasks = this.data.tasks.filter(t => t.id !== id);
    this.save();
  }

  // --- Notes ---
  getNotes(category) {
    if (category && category !== 'all') {
      return this.data.notes.filter(n => n.category === category);
    }
    return this.data.notes;
  }

  addNote(note) {
    note.id = 'n' + Date.now();
    note.createdAt = Date.now();
    note.updatedAt = Date.now();
    this.data.notes.unshift(note);
    this.save();
    return note;
  }

  updateNote(id, updates) {
    const note = this.data.notes.find(n => n.id === id);
    if (note) {
      Object.assign(note, updates, { updatedAt: Date.now() });
      this.save();
    }
    return note;
  }

  deleteNote(id) {
    this.data.notes = this.data.notes.filter(n => n.id !== id);
    this.save();
  }

  // --- Habits ---
  getHabits() {
    return this.data.habits;
  }

  toggleHabit(id) {
    const habit = this.data.habits.find(h => h.id === id);
    if (habit) {
      habit.todayDone = !habit.todayDone;
      if (habit.todayDone) habit.streak++;
      else habit.streak = Math.max(0, habit.streak - 1);
      this.save();
    }
    return habit;
  }

  // --- Places & Restaurants ---
  getPlaces() { return this.data.places; }
  getAttractions() { return this.data.attractions; }

  // --- Chat ---
  getChatMessages() { return this.data.chatMessages; }
  
  addChatMessage(msg) {
    msg.id = 'c' + Date.now();
    this.data.chatMessages.push(msg);
    this.save();
    return msg;
  }

  // --- User ---
  getUser() { return this.data.user; }

  // --- Stats ---
  getProductivityScore() {
    const todayTasks = this.getTasksToday();
    if (todayTasks.length === 0) return 0;
    const completed = todayTasks.filter(t => t.completed).length;
    return Math.round((completed / todayTasks.length) * 100);
  }

  getCompletedCount() {
    return this.data.tasks.filter(t => t.completed).length;
  }

  getNotesCount() {
    return this.data.notes.length;
  }

  getHabitStreak() {
    const maxStreak = Math.max(...this.data.habits.map(h => h.streak), 0);
    return maxStreak;
  }
}

export const store = new Store();
