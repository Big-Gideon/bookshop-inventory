const API_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const showRegister = document.getElementById('showRegister');
  const showLogin = document.getElementById('showLogin');
  const alertMsg = document.getElementById('alertMsg');

  // Toggle Forms
  showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.add('d-none');
    registerForm.classList.remove('d-none');
    alertMsg.classList.add('d-none');
  });

  showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.add('d-none');
    loginForm.classList.remove('d-none');
    alertMsg.classList.add('d-none');
  });

  const showAlert = (message, type) => {
    alertMsg.textContent = message;
    alertMsg.className = `alert alert-${type} d-block`;
  };

  // Login
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'pages/dashboard.html';
      } else {
        showAlert(data.message || 'Login failed', 'danger');
      }
    } catch (err) {
      showAlert('Error connecting to server', 'danger');
    }
  });

  // Register
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert('Registration successful! Please login.', 'success');
        registerForm.classList.add('d-none');
        loginForm.classList.remove('d-none');
      } else {
        showAlert(data.message || 'Registration failed', 'danger');
      }
    } catch (err) {
      showAlert('Error connecting to server', 'danger');
    }
  });

  // Redirect if already logged in
  if (localStorage.getItem('token')) {
    window.location.href = 'pages/dashboard.html';
  }
});
