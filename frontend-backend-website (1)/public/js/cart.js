// ===== Cart Page JS =====

function getCart() {
  // Placeholder for getCart function
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  // Placeholder for saveCart function
  localStorage.setItem('cart', JSON.stringify(cart));
}

function getUser() {
  // Placeholder for getUser function
  return JSON.parse(localStorage.getItem('user'));
}

function showToast(message, isError) {
  // Placeholder for showToast function
  alert(message);
}

function renderCart() {
  var cart = getCart();
  var emptyEl = document.getElementById('cart-empty');
  var layoutEl = document.getElementById('cart-layout');
  var itemsEl = document.getElementById('cart-items');

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    layoutEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  layoutEl.style.display = 'grid';

  itemsEl.innerHTML = cart.map(function (item) {
    return '<div class="cart-item">' +
      '<img src="' + (item.image || '/images/product-1.jpg') + '" alt="' + item.name + '" class="cart-item-image">' +
      '<div class="cart-item-details">' +
        '<h3 class="cart-item-name">' + item.name + '</h3>' +
        '<p class="cart-item-category">' + (item.category || 'Product') + '</p>' +
        '<div class="cart-item-footer">' +
          '<span class="cart-item-price">$' + (Number(item.price) * item.quantity).toFixed(2) + '</span>' +
          '<div class="cart-qty">' +
            '<button onclick="updateQty(\'' + item.id + '\', -1)" aria-label="Decrease quantity">&minus;</button>' +
            '<span>' + item.quantity + '</span>' +
            '<button onclick="updateQty(\'' + item.id + '\', 1)" aria-label="Increase quantity">&plus;</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  updateSummary(cart);
}

function updateQty(id, delta) {
  var cart = getCart();
  var item = cart.find(function (i) { return i.id === id; });
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(function (i) { return i.id !== id; });
  }

  saveCart(cart);
  renderCart();
}

function updateSummary(cart) {
  var subtotal = cart.reduce(function (sum, item) {
    return sum + (Number(item.price) * item.quantity);
  }, 0);
  var shipping = subtotal >= 75 ? 0 : 9.99;

  document.getElementById('cart-subtotal').textContent = '$' + subtotal.toFixed(2);
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'Free' : '$' + shipping.toFixed(2);
  document.getElementById('cart-total').textContent = '$' + (subtotal + shipping).toFixed(2);
}

function handleCheckout() {
  var user = getUser();
  if (!user) {
    showToast('Please sign in to checkout', true);
    setTimeout(function () {
      window.location.href = '/auth.html';
    }, 1000);
    return;
  }

  showToast('Order placed successfully! Thank you.');
  saveCart([]);
  setTimeout(function () {
    renderCart();
  }, 500);
}

document.addEventListener('DOMContentLoaded', function () {
  renderCart();
});
