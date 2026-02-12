// ===== Admin Page JS =====

var selectedFile = null;
var getUser = function() {
  // Placeholder for getUser function implementation
  return localStorage.getItem('user');
};

var showToast = function(message, isError) {
  // Placeholder for showToast function implementation
  alert(message);
};

function checkAdminAuth() {
  var user = getUser();
  var prompt = document.getElementById('admin-login-prompt');
  var content = document.getElementById('admin-content');

  if (user) {
    prompt.style.display = 'none';
    content.style.display = 'block';
    loadAdminProducts();
  } else {
    prompt.style.display = 'block';
    content.style.display = 'none';
  }
}

function handleFileSelect(event) {
  var file = event.target.files[0];
  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    showToast('File size must be under 5MB', true);
    return;
  }

  selectedFile = file;
  var reader = new FileReader();
  reader.onload = function (e) {
    document.getElementById('file-preview-img').src = e.target.result;
    document.getElementById('file-preview').style.display = 'inline-block';
    document.querySelector('.file-upload-area').style.display = 'none';
  };
  reader.readAsDataURL(file);
}

function removeFile() {
  selectedFile = null;
  document.getElementById('product-image').value = '';
  document.getElementById('file-preview').style.display = 'none';
  document.querySelector('.file-upload-area').style.display = 'flex';
}

function handleAddProduct(event) {
  event.preventDefault();

  var name = document.getElementById('product-name').value.trim();
  var price = document.getElementById('product-price').value;
  var description = document.getElementById('product-description').value.trim();
  var category = document.getElementById('product-category').value;
  var errorEl = document.getElementById('product-error');
  var submitBtn = document.getElementById('add-product-btn');

  errorEl.textContent = '';

  if (!name || !price || !description || !category) {
    errorEl.textContent = 'Please fill in all fields.';
    return;
  }

  submitBtn.querySelector('.btn-text').style.display = 'none';
  submitBtn.querySelector('.btn-loader').style.display = 'inline-block';
  submitBtn.disabled = true;

  var uploadAndCreate = function (imageUrl) {
    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        price: Number(price),
        description: description,
        category: category,
        image: imageUrl || ''
      })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.error) {
          errorEl.textContent = data.error;
          submitBtn.querySelector('.btn-text').style.display = 'inline';
          submitBtn.querySelector('.btn-loader').style.display = 'none';
          submitBtn.disabled = false;
          return;
        }
        showToast('Product added successfully!');
        document.getElementById('add-product-form').reset();
        removeFile();
        submitBtn.querySelector('.btn-text').style.display = 'inline';
        submitBtn.querySelector('.btn-loader').style.display = 'none';
        submitBtn.disabled = false;
        loadAdminProducts();
      })
      .catch(function (err) {
        errorEl.textContent = 'Failed to add product.';
        submitBtn.querySelector('.btn-text').style.display = 'inline';
        submitBtn.querySelector('.btn-loader').style.display = 'none';
        submitBtn.disabled = false;
      });
  };

  // Upload image first if selected
  if (selectedFile) {
    var formData = new FormData();
    formData.append('file', selectedFile);

    fetch('/api/upload', {
      method: 'POST',
      body: formData
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.error) {
          errorEl.textContent = data.error;
          submitBtn.querySelector('.btn-text').style.display = 'inline';
          submitBtn.querySelector('.btn-loader').style.display = 'none';
          submitBtn.disabled = false;
          return;
        }
        uploadAndCreate(data.url);
      })
      .catch(function (err) {
        errorEl.textContent = 'Failed to upload image.';
        submitBtn.querySelector('.btn-text').style.display = 'inline';
        submitBtn.querySelector('.btn-loader').style.display = 'none';
        submitBtn.disabled = false;
      });
  } else {
    uploadAndCreate('');
  }
}

function loadAdminProducts() {
  var list = document.getElementById('admin-product-list');
  if (!list) return;

  fetch('/api/products')
    .then(function (res) { return res.json(); })
    .then(function (data) {
      var products = data.products || [];
      if (products.length === 0) {
        list.innerHTML = '<p style="text-align:center;color:var(--color-text-secondary);padding:32px;">No products yet. Add your first product above.</p>';
        return;
      }
      list.innerHTML = products.map(function (product) {
        return '<div class="admin-product-item">' +
          '<img src="' + (product.image || '/images/product-1.jpg') + '" alt="' + product.name + '" class="admin-product-img">' +
          '<div class="admin-product-info">' +
            '<p class="admin-product-name">' + product.name + '</p>' +
            '<p class="admin-product-meta">' + product.category + '</p>' +
          '</div>' +
          '<span class="admin-product-price">$' + Number(product.price).toFixed(2) + '</span>' +
          '<button class="btn btn-sm btn-danger" onclick="deleteProduct(\'' + product.id + '\')">Delete</button>' +
        '</div>';
      }).join('');
    })
    .catch(function () {
      list.innerHTML = '<p style="text-align:center;color:var(--color-text-secondary);padding:32px;">Failed to load products.</p>';
    });
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;

  fetch('/api/products?id=' + id, { method: 'DELETE' })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data.error) {
        showToast(data.error, true);
        return;
      }
      showToast('Product deleted');
      loadAdminProducts();
    })
    .catch(function () {
      showToast('Failed to delete product', true);
    });
}

document.addEventListener('DOMContentLoaded', function () {
  checkAdminAuth();
});
