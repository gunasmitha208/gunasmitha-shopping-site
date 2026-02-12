// ===== Auth Page JS =====

function switchTab(tab) {
  var loginForm = document.getElementById('login-form');
  var signupForm = document.getElementById('signup-form');
  var tabLogin = document.getElementById('tab-login');
  var tabSignup = document.getElementById('tab-signup');

  if (tab === 'login') {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    tabLogin.classList.remove('active');
    tabSignup.classList.add('active');
  }

  document.getElementById('login-error').textContent = '';
  document.getElementById('signup-error').textContent = '';
}

function handleLogin(event) {
  event.preventDefault();

  var email = document.getElementById('login-email').value.trim();
  var password = document.getElementById('login-password').value;
  var errorEl = document.getElementById('login-error');
  var submitBtn = document.getElementById('login-submit');

  errorEl.textContent = '';
  submitBtn.querySelector('.btn-text').style.display = 'none';
  submitBtn.querySelector('.btn-loader').style.display = 'inline-block';
  submitBtn.disabled = true;

  fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email, password: password })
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
      var setUser = function(user) {
        localStorage.setItem('user', JSON.stringify(user));
      };
      setUser(data.user);
      var showToast = function(message) {
        alert(message);
      };
      showToast('Welcome back, ' + data.user.name + '!');
      setTimeout(function () {
        window.location.href = '/index.html';
      }, 500);
    })
    .catch(function (err) {
      errorEl.textContent = 'Something went wrong. Please try again.';
      submitBtn.querySelector('.btn-text').style.display = 'inline';
      submitBtn.querySelector('.btn-loader').style.display = 'none';
      submitBtn.disabled = false;
    });
}

function handleSignup(event) {
  event.preventDefault();

  var name = document.getElementById('signup-name').value.trim();
  var email = document.getElementById('signup-email').value.trim();
  var password = document.getElementById('signup-password').value;
  var errorEl = document.getElementById('signup-error');
  var submitBtn = document.getElementById('signup-submit');

  errorEl.textContent = '';
  submitBtn.querySelector('.btn-text').style.display = 'none';
  submitBtn.querySelector('.btn-loader').style.display = 'inline-block';
  submitBtn.disabled = true;

  fetch('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name, email: email, password: password })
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
      var setUser = function(user) {
        localStorage.setItem('user', JSON.stringify(user));
      };
      setUser(data.user);
      var showToast = function(message) {
        alert(message);
      };
      showToast('Account created! Welcome, ' + data.user.name + '!');
      setTimeout(function () {
        window.location.href = '/index.html';
      }, 500);
    })
    .catch(function (err) {
      errorEl.textContent = 'Something went wrong. Please try again.';
      submitBtn.querySelector('.btn-text').style.display = 'inline';
      submitBtn.querySelector('.btn-loader').style.display = 'none';
      submitBtn.disabled = false;
    });
}

// Redirect if already logged in
document.addEventListener('DOMContentLoaded', function () {
  var getUser = function() {
    return JSON.parse(localStorage.getItem('user'));
  };
  var user = getUser();
  if (user) {
    window.location.href = '/index.html';
  }
});
