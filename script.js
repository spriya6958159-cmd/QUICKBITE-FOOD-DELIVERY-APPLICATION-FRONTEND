const app = {
  state: {
    cart: [],
    user: null,
    location: 'Koramangala, Bangalore',
    currentPage: 'home',
    restaurants: []
  },
  
  init() {
    // Hide splash screen after 1.5 seconds
    setTimeout(() => {
      document.getElementById('splashScreen').style.opacity = '0';
      setTimeout(() => document.getElementById('splashScreen').style.display = 'none', 500);
    }, 1500);

    this.loadMockData();
    this.bindEvents();
    this.renderHome();
    this.updateCartUI();
  },

  loadMockData() {
    this.categories = [
      { id: 1, name: 'Biryani', icon: '🥘' },
      { id: 2, name: 'Pizzas', icon: '🍕' },
      { id: 3, name: 'Burgers', icon: '🍔' },
      { id: 4, name: 'Chinese', icon: '🍜' },
      { id: 5, name: 'Desserts', icon: '🍦' },
      { id: 6, name: 'Healthy', icon: '🥗' },
      { id: 7, name: 'South Indian', icon: '🍛' },
      { id: 8, name: 'Rolls', icon: '🌯' }
    ];

    this.restaurants = [
      {
        id: 101,
        name: 'Meghana Foods',
        rating: 4.6,
        deliveryTime: '25-30',
        cuisines: ['Biryani', 'Andhra', 'South Indian'],
        location: 'Koramangala',
        distance: '2.5 km',
        costForTwo: 500,
        offer: '₹50 OFF',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop',
        isVeg: false,
        menu: [
          { id: 'm1', name: 'Chicken Boneless Biryani', price: 290, type: 'nonveg', desc: 'Special boneless chicken biryani cooked with traditional spices.' },
          { id: 'm2', name: 'Paneer Biryani', price: 250, type: 'veg', desc: 'Aromatic basmati rice cooked with fresh paneer cubes.' }
        ]
      },
      {
        id: 102,
        name: 'Truffles',
        rating: 4.5,
        deliveryTime: '30-40',
        cuisines: ['Burgers', 'American', 'Continental'],
        location: 'Indiranagar',
        distance: '4.0 km',
        costForTwo: 600,
        offer: '20% OFF',
        image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?q=80&w=600&auto=format&fit=crop',
        isVeg: false,
        menu: [
          { id: 'm3', name: 'All American Cheese Burger', price: 220, type: 'nonveg', desc: 'Classic beef patty with cheddar cheese.' },
          { id: 'm4', name: 'Veggie Crunch Burger', price: 180, type: 'veg', desc: 'Crispy veg patty with special mayo.' }
        ]
      },
      {
        id: 103,
        name: 'Leon Grill',
        rating: 4.3,
        deliveryTime: '20-25',
        cuisines: ['Fast Food', 'Burgers', 'Salads'],
        location: 'HSR Layout',
        distance: '1.5 km',
        costForTwo: 400,
        offer: 'Free Delivery',
        image: 'https://images.unsplash.com/photo-1512152272829-410508015ea6?q=80&w=600&auto=format&fit=crop',
        isVeg: false,
        menu: [
          { id: 'm5', name: 'Doner Kebab Wrap', price: 150, type: 'nonveg', desc: 'Authentic Turkish doner wrap.' }
        ]
      },
      {
        id: 104,
        name: 'A2B - Adyar Ananda Bhavan',
        rating: 4.4,
        deliveryTime: '35-40',
        cuisines: ['South Indian', 'Sweets', 'Street Food'],
        location: 'BTM Layout',
        distance: '3.0 km',
        costForTwo: 300,
        offer: '10% OFF',
        image: 'https://images.unsplash.com/photo-1610190179965-0bc490fe7f20?q=80&w=600&auto=format&fit=crop',
        isVeg: true,
        menu: [
          { id: 'm6', name: 'Mini Tiffin', price: 120, type: 'veg', desc: 'Assortment of idli, dosa, pongal and sweet.' }
        ]
      },
      {
        id: 105,
        name: 'Domino\'s Pizza',
        rating: 4.2,
        deliveryTime: '25',
        cuisines: ['Pizzas', 'Italian', 'Fast Food'],
        location: 'Koramangala',
        distance: '1.2 km',
        costForTwo: 400,
        offer: '₹100 OFF',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop',
        isVeg: false,
        menu: [
          { id: 'm7', name: 'Farmhouse Pizza', price: 399, type: 'veg', desc: 'Onion, Capsicum, Tomato & Grilled Mushroom' },
          { id: 'm8', name: 'Pepperoni Pizza', price: 449, type: 'nonveg', desc: 'Classic pepperoni with extra cheese' }
        ]
      }
    ];
  },

  bindEvents() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', (e) => this.showPage(e.currentTarget.dataset.page));
    });

    document.getElementById('cartBtn').addEventListener('click', () => this.showPage('cart'));
    document.getElementById('offersBtn').addEventListener('click', () => this.showPage('offers'));
    
    // Modals
    document.getElementById('profileBtn').addEventListener('click', () => {
      if(this.state.user) {
        this.showPage('profile');
      } else {
        document.getElementById('authModal').style.display = 'flex';
      }
    });
    document.getElementById('authClose').addEventListener('click', () => document.getElementById('authModal').style.display = 'none');
    document.getElementById('locationSelector').addEventListener('click', () => document.getElementById('locationModal').style.display = 'flex');
    document.getElementById('locationClose').addEventListener('click', () => document.getElementById('locationModal').style.display = 'none');

    // Auth Tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        if(e.target.dataset.tab === 'login') {
          document.getElementById('loginForm').style.display = 'block';
          document.getElementById('signupForm').style.display = 'none';
        } else {
          document.getElementById('loginForm').style.display = 'none';
          document.getElementById('signupForm').style.display = 'block';
        }
      });
    });

    // Login Form Submit
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('loginPhone').value;
      this.state.user = { phone, name: 'User' };
      document.getElementById('authModal').style.display = 'none';
      document.getElementById('profileLabel').innerText = 'Profile';
      this.showToast('Logged in successfully!');
    });

    // Filters
    document.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        e.target.classList.add('active');
        this.applyFilter(e.target.dataset.filter);
      });
    });

    // Search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      if(q.length > 2) {
        this.showPage('search');
        this.renderSearchResults(q);
      } else if (q.length === 0 && this.state.currentPage === 'search') {
        this.showPage('home');
      }
    });

    // Hero Carousel
    setInterval(() => {
      const slides = document.querySelectorAll('.hero-slide');
      let activeIdx = Array.from(slides).findIndex(s => s.classList.contains('active'));
      slides[activeIdx].classList.remove('active');
      activeIdx = (activeIdx + 1) % slides.length;
      slides[activeIdx].classList.add('active');
    }, 4000);
  },

  showPage(pageId) {
    this.state.currentPage = pageId;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
    const targetPage = document.getElementById(pageId + 'Page');
    if (targetPage) {
        targetPage.classList.add('active-page');
    }
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navBtn = document.querySelector(`.nav-item[data-page="${pageId}"]`);
    if(navBtn) navBtn.classList.add('active');

    window.scrollTo(0,0);

    if(pageId === 'cart') this.renderCart();
    if(pageId === 'profile' && this.state.user) this.renderProfile();
    if(pageId === 'offers') this.renderOffers();
  },

  renderHome() {
    // Categories
    const catContainer = document.getElementById('categoriesScroll');
    catContainer.innerHTML = this.categories.map(c => `
      <div class="category-item" onclick="app.showToast('Showing ${c.name} options')">
        <div class="category-img-wrapper">${c.icon}</div>
        <span>${c.name}</span>
      </div>
    `).join('');

    // Top Chains
    const topChainsContainer = document.getElementById('topChains');
    topChainsContainer.innerHTML = this.restaurants.slice(0, 4).map(r => this.createRestaurantCard(r)).join('');

    // All Restaurants
    this.renderRestaurantsGrid(this.restaurants);
    document.getElementById('restaurantCount').innerText = `${this.restaurants.length} restaurants`;
  },

  createRestaurantCard(r) {
    return `
      <div class="restaurant-card" onclick="app.openRestaurant(${r.id})">
        <div class="res-image-container">
          <img src="${r.image}" class="res-image" alt="${r.name}">
          ${r.offer ? `<div class="res-offer">${r.offer}</div>` : ''}
        </div>
        <div class="res-info">
          <h3 class="res-name">${r.name}</h3>
          <div class="res-meta">
            <span class="res-rating">⭐ ${r.rating}</span>
            <span>•</span>
            <span>${r.deliveryTime} mins</span>
          </div>
          <p class="res-cuisines">${r.cuisines.join(', ')}</p>
          <div class="res-footer">
            <span>${r.location}</span>
          </div>
        </div>
      </div>
    `;
  },

  renderRestaurantsGrid(restaurantsToRender) {
    const grid = document.getElementById('restaurantsGrid');
    if(restaurantsToRender.length === 0) {
      grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No restaurants found matching your criteria.</div>';
    } else {
      grid.innerHTML = restaurantsToRender.map(r => this.createRestaurantCard(r)).join('');
    }
    document.getElementById('restaurantCount').innerText = `${restaurantsToRender.length} restaurants`;
  },

  applyFilter(type) {
    let filtered = [...this.restaurants];
    if(type === 'rating') filtered = filtered.filter(r => r.rating >= 4.0);
    else if(type === 'delivery') filtered = filtered.sort((a,b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
    else if(type === 'price-low') filtered = filtered.sort((a,b) => a.costForTwo - b.costForTwo);
    else if(type === 'price-high') filtered = filtered.sort((a,b) => b.costForTwo - a.costForTwo);
    else if(type === 'veg') filtered = filtered.filter(r => r.isVeg);
    else if(type === 'nonveg') filtered = filtered.filter(r => !r.isVeg);
    
    this.renderRestaurantsGrid(filtered);
  },

  openRestaurant(id) {
    const r = this.restaurants.find(res => res.id === id);
    if(!r) return;
    
    this.showPage('restaurant');
    const container = document.getElementById('restaurantDetail');
    
    container.innerHTML = `
      <div class="restaurant-detail-header">
        <div class="rd-info">
          <h1>${r.name}</h1>
          <p class="rd-meta">${r.cuisines.join(', ')} • ${r.location} • ${r.distance}</p>
          <p class="rd-meta" style="margin-top: 8px;">🚴 ${r.deliveryTime} mins | ₹${r.costForTwo} for two</p>
        </div>
        <div class="rd-rating-box">
          <div class="rd-rating-val">⭐ ${r.rating}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">1K+ ratings</div>
        </div>
      </div>
      
      <h3 class="menu-section-title">Recommended Menu</h3>
      <div class="menu-list">
        ${r.menu.map(item => `
          <div class="menu-item">
            <div class="menu-item-info">
              <div class="menu-item-type ${item.type === 'veg' ? 'type-veg' : 'type-nonveg'}">
                ${item.type === 'veg' ? '🟢 VEG' : '🔴 NON-VEG'}
              </div>
              <div class="menu-item-name">${item.name}</div>
              <div class="menu-item-price">₹${item.price}</div>
              <div class="menu-item-desc">${item.desc}</div>
            </div>
            <div class="menu-item-img-wrap">
              <div class="add-btn" onclick="app.addToCart(${r.id}, '${item.id}')">ADD</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  addToCart(resId, itemId) {
    const res = this.restaurants.find(r => r.id === resId);
    const item = res.menu.find(m => m.id === itemId);
    
    const existing = this.state.cart.find(c => c.item.id === itemId);
    if(existing) {
      existing.qty++;
    } else {
      this.state.cart.push({ res, item, qty: 1 });
    }
    
    this.updateCartUI();
    this.showToast('Item added to cart!');
  },

  updateCartQty(itemId, change) {
    const index = this.state.cart.findIndex(c => c.item.id === itemId);
    if(index !== -1) {
      this.state.cart[index].qty += change;
      if(this.state.cart[index].qty <= 0) {
        this.state.cart.splice(index, 1);
      }
      this.updateCartUI();
      if(this.state.currentPage === 'cart') this.renderCart();
    }
  },

  updateCartUI() {
    const totalItems = this.state.cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = this.state.cart.reduce((sum, i) => sum + (i.item.price * i.qty), 0);
    
    // Header badge
    const badge = document.getElementById('cartBadge');
    if(totalItems > 0) {
      badge.style.display = 'flex';
      badge.innerText = totalItems;
    } else {
      badge.style.display = 'none';
    }

    // Bottom Nav badge
    const navBadge = document.getElementById('navCartBadge');
    if(totalItems > 0) {
      navBadge.style.display = 'flex';
      navBadge.innerText = totalItems;
    } else {
      navBadge.style.display = 'none';
    }

    // Float Mobile
    const float = document.getElementById('cartFloat');
    if(totalItems > 0 && this.state.currentPage !== 'cart' && window.innerWidth <= 768) {
      float.classList.add('show-mobile');
      document.getElementById('cartFloatCount').innerText = `${totalItems} item(s)`;
      document.getElementById('cartFloatTotal').innerText = `₹${totalPrice}`;
    } else {
      float.classList.remove('show-mobile');
    }
  },

  renderCart() {
    const container = document.getElementById('cartContainer');
    
    if(this.state.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-img">🛒</div>
          <h2 style="margin-bottom: 10px;">Your cart is empty</h2>
          <p class="cart-empty-text">You can go to home page to view more restaurants</p>
          <button class="btn-primary" onclick="app.showPage('home')">SEE RESTAURANTS NEAR YOU</button>
        </div>
      `;
      return;
    }

    const itemTotal = this.state.cart.reduce((sum, i) => sum + (i.item.price * i.qty), 0);
    const deliveryFee = 40;
    const taxes = Math.round(itemTotal * 0.05);
    const grandTotal = itemTotal + deliveryFee + taxes;

    container.innerHTML = `
      <div class="cart-layout">
        <div class="cart-items-box">
          <h2 style="margin-bottom: 20px;">Order Details</h2>
          <div style="margin-bottom: 15px; font-weight: 700;">
            Ordering from: ${this.state.cart[0].res.name}
          </div>
          ${this.state.cart.map(c => `
            <div class="cart-item">
              <div style="flex: 1;">
                <div class="cart-item-name">${c.item.name}</div>
                <div class="cart-item-price">₹${c.item.price} x ${c.qty}</div>
              </div>
              <div class="qty-controls">
                <button class="qty-btn" onclick="app.updateCartQty('${c.item.id}', -1)">-</button>
                <span class="qty-val">${c.qty}</span>
                <button class="qty-btn" onclick="app.updateCartQty('${c.item.id}', 1)">+</button>
              </div>
              <div style="font-weight: 700; width: 60px; text-align: right;">
                ₹${c.item.price * c.qty}
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="cart-summary-box">
          <h3 style="margin-bottom: 20px;">Bill Details</h3>
          <div class="summary-row">
            <span>Item Total</span>
            <span>₹${itemTotal}</span>
          </div>
          <div class="summary-row">
            <span>Delivery Fee</span>
            <span>₹${deliveryFee}</span>
          </div>
          <div class="summary-row">
            <span>Taxes & Charges</span>
            <span>₹${taxes}</span>
          </div>
          <div class="summary-total">
            <span>TO PAY</span>
            <span>₹${grandTotal}</span>
          </div>
          <button class="btn-checkout" onclick="app.checkout()">
            Place Order
          </button>
        </div>
      </div>
    `;
  },

  checkout() {
    if(!this.state.user) {
      this.showToast('Please login to place an order');
      document.getElementById('authModal').style.display = 'flex';
      return;
    }
    
    this.state.cart = [];
    this.updateCartUI();
    this.showPage('tracking');
    this.renderTracking();
  },

  renderTracking() {
    const container = document.getElementById('trackingContainer');
    container.innerHTML = `
      <div class="tracking-card">
        <div class="tracking-animation">🛵</div>
        <div class="tracking-status">Order Accepted!</div>
        <div class="tracking-time">Arriving in 35 mins</div>
        <div class="progress-bar">
          <div class="progress-fill" id="trackProgress"></div>
        </div>
        <p style="color: var(--text-muted); margin-bottom: 20px;">
          The restaurant is preparing your food.
        </p>
        <button class="btn-primary" onclick="app.showPage('home')">Back to Home</button>
      </div>
    `;
    
    setTimeout(() => {
      const prog = document.getElementById('trackProgress');
      if(prog) prog.style.width = '30%';
    }, 500);
  },

  renderSearchResults(q) {
    const matches = this.restaurants.filter(r => 
      r.name.toLowerCase().includes(q) || 
      r.cuisines.some(c => c.toLowerCase().includes(q))
    );
    
    document.getElementById('searchPageTitle').innerText = `Search Results for "${q}"`;
    const grid = document.getElementById('searchResultsGrid');
    
    if(matches.length === 0) {
      grid.innerHTML = '<div style="text-align: center; width: 100%; padding: 40px; color: var(--text-muted);">No results found. Try another search.</div>';
    } else {
      grid.innerHTML = matches.map(r => this.createRestaurantCard(r)).join('');
    }
  },

  renderOffers() {
    const grid = document.getElementById('offersGrid');
    const offersRes = this.restaurants.filter(r => r.offer);
    grid.innerHTML = offersRes.map(r => this.createRestaurantCard(r)).join('');
  },
  
  renderProfile() {
      const container = document.getElementById('profileContainer');
      if (container) {
          container.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <h2>Welcome, ${this.state.user.name}</h2>
                <p>${this.state.user.phone}</p>
                <button class="btn-primary" style="margin-top: 20px;" onclick="app.logout()">Logout</button>
            </div>
          `;
      }
  },
  
  logout() {
      this.state.user = null;
      document.getElementById('profileLabel').innerText = 'Login';
      this.showPage('home');
      this.showToast('Logged out successfully');
  },

  applyOffer(code) {
    this.showToast(`Offer ${code} applied! Check your cart.`);
  },

  scrollSection(id, dir) {
    const el = document.getElementById(id);
    el.scrollBy({ left: dir * 300, behavior: 'smooth' });
  },

  showToast(msg) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    container.appendChild(toast);
    
    setTimeout(() => {
      if(toast.parentElement) container.removeChild(toast);
    }, 3000);
  }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
