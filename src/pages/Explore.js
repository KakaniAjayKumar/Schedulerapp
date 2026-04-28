// ============================================
// PLANORA — Explore Page
// ============================================

import { store } from '../store.js';

export function renderExplore() {
  const container = document.createElement('div');
  let activeTab = 'nearby';

  const hour = new Date().getHours();
  const isLunchTime = hour >= 11 && hour < 15;

  function render() {
    const places = store.getPlaces();
    const attractions = store.getAttractions();

    container.innerHTML = `
      <div class="animate-stagger">
        <h2 style="font-size:var(--fs-2xl);font-weight:var(--fw-bold);margin-bottom:var(--sp-4)">🌍 Explore</h2>

        <!-- Tabs -->
        <div class="explore-tabs">
          <div class="tab-bar">
            <div class="tab-item ${activeTab === 'nearby' ? 'active' : ''}" data-tab="nearby">Nearby</div>
            <div class="tab-item ${activeTab === 'food' ? 'active' : ''}" data-tab="food">Food</div>
            <div class="tab-item ${activeTab === 'travel' ? 'active' : ''}" data-tab="travel">Travel</div>
            <div class="tab-item ${activeTab === 'work' ? 'active' : ''}" data-tab="work">Spaces</div>
          </div>
        </div>

        <!-- Map Card -->
        <div class="explore-map-card">
          <div class="map-placeholder">
            <i data-lucide="map-pin" class="map-placeholder-icon" style="width:32px;height:32px"></i>
            <div class="map-placeholder-text">Interactive Map</div>
            <div style="font-size:var(--fs-xs);color:var(--text-tertiary)">📍 Your location: Downtown Area</div>
          </div>
        </div>

        ${activeTab === 'nearby' ? renderNearbyTab(attractions) : ''}
        ${activeTab === 'food' ? renderFoodTab(places, isLunchTime) : ''}
        ${activeTab === 'travel' ? renderTravelTab(attractions) : ''}
        ${activeTab === 'work' ? renderWorkspacesTab(attractions) : ''}
      </div>
    `;

    setTimeout(() => {
      container.querySelectorAll('[data-tab]').forEach(tab => {
        tab.addEventListener('click', () => {
          activeTab = tab.dataset.tab;
          render();
        });
      });
      if (window.lucide) window.lucide.createIcons({ nodes: [container] });
    }, 50);
  }

  render();
  return container;
}

function renderNearbyTab(attractions) {
  return `
    <!-- Popular Nearby -->
    <div class="section-header">
      <span class="section-title">🏛️ Popular Nearby</span>
    </div>
    <div class="h-scroll" style="margin-bottom:var(--sp-5)">
      ${attractions.map(a => `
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

    <!-- Categories -->
    <div class="section-header">
      <span class="section-title">📂 Categories</span>
    </div>
    <div class="home-grid">
      ${[
        { icon: '🍕', label: 'Food & Dining', count: '24 places', color: 'icon-coral' },
        { icon: '🎭', label: 'Entertainment', count: '12 places', color: 'icon-purple' },
        { icon: '🌿', label: 'Nature & Parks', count: '8 places', color: 'icon-green' },
        { icon: '💼', label: 'Workspaces', count: '6 places', color: 'icon-cyan' },
      ].map(cat => `
        <div class="stat-card">
          <div class="stat-card-icon ${cat.color}">${cat.icon}</div>
          <div style="font-size:var(--fs-base);font-weight:var(--fw-semibold)">${cat.label}</div>
          <div class="stat-card-label">${cat.count}</div>
        </div>
      `).join('')}
    </div>

    <!-- Trending Spots -->
    <div style="margin-top:var(--sp-5)">
      <div class="section-header">
        <span class="section-title">🔥 Trending Spots</span>
      </div>
      ${attractions.slice(0, 3).map(a => `
        <div class="restaurant-card">
          <div class="restaurant-image">${a.emoji}</div>
          <div class="restaurant-info">
            <div class="restaurant-name">${a.name}</div>
            <div class="restaurant-cuisine">${a.category}</div>
            <div class="restaurant-meta">
              <span class="restaurant-rating">⭐ ${a.rating}</span>
              <span class="restaurant-time">📍 ${a.distance}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderFoodTab(places, isLunchTime) {
  return `
    ${isLunchTime ? `
      <div class="food-suggestion">
        <div class="food-suggestion-header">
          <span style="font-size: 1.4rem">🍽️</span>
          <div>
            <div class="food-suggestion-title">It's Lunch Time!</div>
            <div class="food-suggestion-subtitle">Here are the best picks near you</div>
          </div>
        </div>
      </div>
    ` : ''}

    <!-- Delivery Partners -->
    <div class="section-header">
      <span class="section-title">🚀 Quick Order</span>
    </div>
    <div style="display:flex;gap:var(--sp-3);margin-bottom:var(--sp-5)">
      <div class="glass-card" style="flex:1;text-align:center;cursor:pointer">
        <div style="font-size:1.5rem;margin-bottom:var(--sp-1)">🟠</div>
        <div style="font-size:var(--fs-sm);font-weight:var(--fw-semibold)">Swiggy</div>
        <div class="delivery-badge swiggy" style="margin-top:var(--sp-1)">30 min avg</div>
      </div>
      <div class="glass-card" style="flex:1;text-align:center;cursor:pointer">
        <div style="font-size:1.5rem;margin-bottom:var(--sp-1)">🔴</div>
        <div style="font-size:var(--fs-sm);font-weight:var(--fw-semibold)">Zomato</div>
        <div class="delivery-badge zomato" style="margin-top:var(--sp-1)">25 min avg</div>
      </div>
    </div>

    <!-- Popular Dishes -->
    <div class="section-header">
      <span class="section-title">🍕 Popular Dishes</span>
    </div>
    <div class="h-scroll" style="margin-bottom:var(--sp-5)">
      ${['🍕 Pizza', '🍔 Burger', '🍛 Curry', '🥗 Salad', '🍣 Sushi', '🌮 Tacos', '🍝 Pasta'].map(dish => `
        <div class="chip" style="padding:var(--sp-2) var(--sp-4);font-size:var(--fs-base)">${dish}</div>
      `).join('')}
    </div>

    <!-- Restaurants -->
    <div class="section-header">
      <span class="section-title">🍽️ Nearby Restaurants</span>
    </div>
    ${places.map(place => `
      <div class="restaurant-card">
        <div class="restaurant-image">${place.emoji}</div>
        <div class="restaurant-info">
          <div class="restaurant-name">${place.name}</div>
          <div class="restaurant-cuisine">${place.cuisine}</div>
          <div class="restaurant-meta">
            <span class="restaurant-rating">⭐ ${place.rating}</span>
            <span class="restaurant-time">🕐 ${place.deliveryTime}</span>
            <span class="restaurant-price">${place.priceRange}</span>
          </div>
          <div class="restaurant-actions">
            <button class="btn btn-sm btn-primary">Order Now</button>
            <button class="btn btn-sm btn-ghost">
              <i data-lucide="navigation" style="width:14px;height:14px"></i> Directions
            </button>
          </div>
        </div>
      </div>
    `).join('')}
  `;
}

function renderTravelTab(attractions) {
  const travelPlaces = [
    { name: 'Sunset Beach', emoji: '🏖️', rating: 4.8, distance: '12 km', desc: 'Beautiful sunset views and golden sands' },
    { name: 'Mountain Trail', emoji: '🏔️', rating: 4.9, distance: '25 km', desc: 'Scenic hiking with panoramic views' },
    { name: 'Heritage Fort', emoji: '🏰', rating: 4.6, distance: '8 km', desc: 'Historic landmark with guided tours' },
    { name: 'Waterfall Valley', emoji: '⛰️', rating: 4.7, distance: '30 km', desc: 'Natural waterfalls and trekking' },
  ];

  return `
    <div class="section-header">
      <span class="section-title">✈️ Recommended Trips</span>
    </div>
    <div class="ai-suggestion-banner" style="margin-bottom:var(--sp-4)">
      <span class="ai-icon">🤖</span>
      <span class="ai-text">Based on weather (24°C, clear skies), today's perfect for an outdoor trip!</span>
    </div>
    ${travelPlaces.map(place => `
      <div class="restaurant-card">
        <div class="restaurant-image" style="font-size:2.5rem">${place.emoji}</div>
        <div class="restaurant-info">
          <div class="restaurant-name">${place.name}</div>
          <div class="restaurant-cuisine">${place.desc}</div>
          <div class="restaurant-meta">
            <span class="restaurant-rating">⭐ ${place.rating}</span>
            <span class="restaurant-time">📍 ${place.distance}</span>
          </div>
          <div class="restaurant-actions">
            <button class="btn btn-sm btn-primary">
              <i data-lucide="navigation" style="width:14px;height:14px"></i> Get Route
            </button>
            <button class="btn btn-sm btn-ghost">
              <i data-lucide="bookmark" style="width:14px;height:14px"></i> Save
            </button>
          </div>
        </div>
      </div>
    `).join('')}

    <div style="margin-top:var(--sp-5)">
      <div class="section-header">
        <span class="section-title">🗺️ Famous Attractions</span>
      </div>
      <div class="h-scroll">
        ${attractions.map(a => `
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
}

function renderWorkspacesTab() {
  const workspaces = [
    { name: 'WeWork Downtown', emoji: '🏢', rating: 4.6, distance: '0.8 km', price: '$15/day', amenities: 'WiFi • Coffee • Meeting Rooms' },
    { name: 'The Hive Cowork', emoji: '🐝', rating: 4.4, distance: '1.2 km', price: '$12/day', amenities: 'WiFi • Standing Desks • Lounge' },
    { name: 'Creative Loft', emoji: '🎨', rating: 4.7, distance: '2.0 km', price: '$20/day', amenities: 'WiFi • Studio • Event Space' },
    { name: 'Library Workspace', emoji: '📚', rating: 4.5, distance: '0.5 km', price: 'Free', amenities: 'WiFi • Quiet Zone • Power Outlets' },
  ];

  return `
    <div class="section-header">
      <span class="section-title">💼 Nearby Workspaces</span>
    </div>
    <div class="ai-suggestion-banner" style="margin-bottom:var(--sp-4)">
      <span class="ai-icon">💡</span>
      <span class="ai-text">You have 3 hours of deep work scheduled. Library Workspace is nearby and quiet!</span>
    </div>
    ${workspaces.map(ws => `
      <div class="restaurant-card">
        <div class="restaurant-image" style="font-size:2.5rem">${ws.emoji}</div>
        <div class="restaurant-info">
          <div class="restaurant-name">${ws.name}</div>
          <div class="restaurant-cuisine">${ws.amenities}</div>
          <div class="restaurant-meta">
            <span class="restaurant-rating">⭐ ${ws.rating}</span>
            <span class="restaurant-time">📍 ${ws.distance}</span>
            <span class="restaurant-price">${ws.price}</span>
          </div>
          <div class="restaurant-actions">
            <button class="btn btn-sm btn-primary">Book Now</button>
            <button class="btn btn-sm btn-ghost">
              <i data-lucide="navigation" style="width:14px;height:14px"></i> Directions
            </button>
          </div>
        </div>
      </div>
    `).join('')}
  `;
}
