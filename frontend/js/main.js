const API_URL = 'http://localhost:3000/api';

// Check Authentication
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

if (!token && !window.location.pathname.endsWith('index.html')) {
  window.location.href = '../index.html';
}

// Setup common UI elements
document.addEventListener('DOMContentLoaded', () => {
  // Set username in header if element exists
  const usernameDisplay = document.getElementById('usernameDisplay');
  if (usernameDisplay && user) {
    usernameDisplay.textContent = user.username;
  }

  // Handle Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '../index.html';
    });
  }
});

// Helper for authenticated API calls
async function fetchAPI(endpoint, options = {}) {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };

  const finalOptions = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    }
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, finalOptions);
    if (response.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '../index.html';
      throw new Error('Unauthorized');
    }
    
    // For DELETE requests or 204 No Content
    if (response.status === 204) return null;
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'API request failed');
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
