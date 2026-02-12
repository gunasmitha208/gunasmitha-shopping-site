// ===== ATELIER - Main Application JS =====

// --- Toast Notification ---
function showToast(message, isError) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = 'toast show' + (isError ? ' error' : '');
  setTimeout(function () {
    toast.className = 'toast';
  }, 3000);
}

// --- Cart Helpers ---
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('atelier_cart') || '[]');
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('atelier_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  var cart = getCart();
  var total = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
  var badges = document.querySelectorAll('#cart-badge');
  badges.forEach(function (badge) {
    badge.textContent = total;
  });
}

function addToCart(product) {
  var cart = getCart();
  var existing = cart.find(function (item) { return item.id === product.id; });
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity: 1
    });
  }
  saveCart(cart);
  showToast('Added to cart: ' + product.name);
}

// --- Auth State ---
function getUser() {
  try {
    return JSON.parse(localStorage.getItem('atelier_user') || 'null');
  } catch (e) {
    return null;
  }
}

function setUser(user) {
  if (user) {
    localStorage.setItem('atelier_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('atelier_user');
  }
  updateAuthUI();
}

function updateAuthUI() {
  var user = getUser();
  var authLink = document.getElementById('auth-link');
  var authLinkMobile = document.getElementById('auth-link-mobile');
  var logoutBtn = document.getElementById('logout-btn');
  var logoutBtnMobile = document.getElementById('logout-btn-mobile');

  if (user) {
    if (authLink) {
      authLink.textContent = user.name;
      authLink.href = '#';
    }
    if (authLinkMobile) {
      authLinkMobile.textContent = user.name;
      authLinkMobile.href = '#';
    }
    if (logoutBtn) logoutBtn.style.display = 'inline-flex';
    if (logoutBtnMobile) logoutBtnMobile.style.display = 'inline-flex';
  } else {
    if (authLink) {
      authLink.textContent = 'Sign In';
      authLink.href = '/auth.html';
    }
    if (authLinkMobile) {
      authLinkMobile.textContent = 'Sign In';
      authLinkMobile.href = '/auth.html';
    }
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (logoutBtnMobile) logoutBtnMobile.style.display = 'none';
  }
}

function handleLogout() {
  fetch('/api/auth/logout', { method: 'POST' })
    .then(function () {
      setUser(null);
      showToast('Logged out successfully');
      window.location.href = '/index.html';
    })
    .catch(function () {
      setUser(null);
      window.location.href = '/index.html';
    });
}

// --- Mobile Menu ---
function initMobileMenu() {
  var btn = document.getElementById('mobile-menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }
}

// --- Load Products on Home Page ---
function loadProducts() {
  var grid = document.getElementById('products-grid');
  if (!grid) return;

  fetch('/api/products')
    .then(function (res) { return res.json(); })
    .then(function (data) {
      var products = data.products || [];
      if (products.length === 0) {
        grid.innerHTML = '<p style="text-align:center;color:var(--color-text-secondary);grid-column:1/-1;padding:40px;">No products available yet.</p>';
        return;
      }
      grid.innerHTML = products.map(function (product) {
        return '<div class="product-card">' +
          '<div class="product-image-wrapper">' +
            '<img src="' + (product.image || '/images/product-1.jpg') + '" alt="' + product.name + '">' +
            '<div class="product-overlay">' +
              '<button class="btn btn-primary btn-sm" onclick=\'addToCart(' + JSON.stringify({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category
              }).replace(/'/g, "\\'") + ')\'>Add to Cart</button>' +
            '</div>' +
          '</div>' +
          '<div class="product-info">' +
            '<p class="product-category">' + product.category + '</p>' +
            '<h3 class="product-name">' + product.name + '</h3>' +
            '<p class="product-description">' + product.description + '</p>' +
            '<div class="product-footer">' +
              '<span class="product-price">$' + Number(product.price).toFixed(2) + '</span>' +
              '<button class="product-add-btn" onclick=\'addToCart(' + JSON.stringify({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category
              }).replace(/'/g, "\\'") + ')\'>' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 01-8 0"></path></svg>' +
                'Add' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    })
    .catch(function (err) {
      grid.innerHTML = '<p style="text-align:center;color:var(--color-text-secondary);grid-column:1/-1;padding:40px;">Failed to load products.</p>';
    });
}

// --- Logout button listeners ---
function initLogoutButtons() {
  var logoutBtn = document.getElementById('logout-btn');
  var logoutBtnMobile = document.getElementById('logout-btn-mobile');
  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
  if (logoutBtnMobile) logoutBtnMobile.addEventListener('click', handleLogout);
}

// --- Init ---
document.addEventListener('DOMContentLoaded', function () {
  updateCartBadge();
  updateAuthUI();
  initMobileMenu();
  initLogoutButtons();
  loadProducts();
});
