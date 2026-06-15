// HousePick Frontend Application JS

// API base URL - adjust if your backend is on a different URL
const API_BASE_URL = 'http://localhost:3000/api';

// Store loaded properties for filtering
let allProperties = [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  console.log('HousePick App Loaded');
  
  // Load properties from backend
  loadProperties();
  
  // Search functionality
  const searchBtn = document.getElementById('searchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', handleSearch);
  }
});

// Load and display properties from backend API
function loadProperties() {
  const grid = document.getElementById('propertiesGrid');
  if (!grid) return;
  
  // Show loading state
  grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">Loading properties...</p>';
  
  // Fetch properties from backend API
  fetch(`${API_BASE_URL}/properties`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(properties => {
      allProperties = properties;
      displayProperties(allProperties);
    })
    .catch(error => {
      console.error('Error loading properties:', error);
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #DC2626;">
        Error loading properties. Please make sure the backend server is running on ${API_BASE_URL}
      </p>`;
    });
}

// Display properties in grid
function displayProperties(properties) {
  const grid = document.getElementById('propertiesGrid');
  if (!grid) return;
  
  if (properties.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No properties available.</p>';
    return;
  }
  
  grid.innerHTML = properties.map(property => `
    <div class="property-card">
      <img src="${property.image || 'images/placeholder-1.jpg'}" alt="${property.title}" class="property-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22280%22 height=%22200%22%3E%3Crect fill=%22%23E5E7EB%22 width=%22280%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2220%22 fill=%22%239CA3AF%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3EProperty Image%3C/text%3E%3C/svg%3E'">
      <div class="property-info">
        <h3 class="card-title">${property.title}</h3>
        <p class="property-location">📍 ${property.location}</p>
        <p class="property-price">Ksh ${property.price.toLocaleString()}/month</p>
        <div class="amenities">
          ${Array.isArray(property.amenities) ? property.amenities.map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('') : ''}
        </div>
        <button class="btn" style="width: 100%; margin-top: 1rem;" onclick="addToCart('${property._id}')">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// Search properties
function handleSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchTerm = searchInput.value.toLowerCase();
  
  if (!searchTerm) {
    alert('Please enter a search term');
    return;
  }
  
  const filtered = allProperties.filter(prop => 
    prop.location.toLowerCase().includes(searchTerm) ||
    prop.title.toLowerCase().includes(searchTerm) ||
    (prop.description && prop.description.toLowerCase().includes(searchTerm))
  );
  
  if (filtered.length === 0) {
    alert('No properties found matching: ' + searchTerm);
    displayProperties(allProperties);
    return;
  }
  
  console.log('Found ' + filtered.length + ' properties');
  displayProperties(filtered);
}

// Add property to cart
function addToCart(propertyId) {
  const property = allProperties.find(p => p._id === propertyId);
  
  if (!property) {
    alert('Property not found');
    return;
  }
  
  let cart = JSON.parse(localStorage.getItem('housepickCart')) || [];
  
  // Check if already in cart
  if (cart.find(p => p._id === propertyId)) {
    alert('This property is already in your cart');
    return;
  }
  
  cart.push(property);
  localStorage.setItem('housepickCart', JSON.stringify(cart));
  
  alert(property.title + ' added to cart!');
  console.log('Cart updated:', cart);
}

// Real API functions - Replace the placeholder API object
const API = {
  baseUrl: 'http://localhost:3000/api',
  
  // Helper to get auth headers
  getHeaders: function() {
    const token = localStorage.getItem('authToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  },
  
  // Auth endpoints
  register: async function(userData) {
    try {
      const response = await fetch(this.baseUrl + '/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      return data;
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },
  
  login: async function(email, password) {
    try {
      const response = await fetch(this.baseUrl + '/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },
  
  // Properties endpoints
  getProperties: async function() {
    try {
      const response = await fetch(this.baseUrl + '/properties', {
        headers: this.getHeaders()
      });
      if (!response.ok) {
        throw new Error('Failed to fetch properties');
      }
      return await response.json();
    } catch (error) {
      console.error('Get properties error:', error);
      throw error;
    }
  },
  
  getProperty: async function(id) {
    try {
      const response = await fetch(this.baseUrl + '/properties/' + id, {
        headers: this.getHeaders()
      });
      if (!response.ok) {
        throw new Error('Property not found');
      }
      return await response.json();
    } catch (error) {
      console.error('Get property error:', error);
      throw error;
    }
  },
  
  addProperty: async function(propertyData) {
    try {
      const response = await fetch(this.baseUrl + '/properties', {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(propertyData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to add property');
      }
      return data;
    } catch (error) {
      console.error('Add property error:', error);
      throw error;
    }
  },
  
  updateProperty: async function(id, propertyData) {
    try {
      const response = await fetch(this.baseUrl + '/properties/' + id, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(propertyData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update property');
      }
      return data;
    } catch (error) {
      console.error('Update property error:', error);
      throw error;
    }
  },
  
  deleteProperty: async function(id) {
    try {
      const response = await fetch(this.baseUrl + '/properties/' + id, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete property');
      }
      return data;
    } catch (error) {
      console.error('Delete property error:', error);
      throw error;
    }
  },
  
  // Payment endpoints
  initiatePayment: async function(paymentData) {
    try {
      const response = await fetch(this.baseUrl + '/payments/initiate', {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(paymentData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Payment failed');
      }
      return data;
    } catch (error) {
      console.error('Payment error:', error);
      throw error;
    }
  },
  
  // Dashboard endpoints
  getTenantDashboard: async function() {
    try {
      const response = await fetch(this.baseUrl + '/dashboard/tenant', {
        headers: this.getHeaders()
      });
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard');
      }
      return await response.json();
    } catch (error) {
      console.error('Get tenant dashboard error:', error);
      throw error;
    }
  },
  
  getLandlordDashboard: async function() {
    try {
      const response = await fetch(this.baseUrl + '/dashboard/landlord', {
        headers: this.getHeaders()
      });
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard');
      }
      return await response.json();
    } catch (error) {
      console.error('Get landlord dashboard error:', error);
      throw error;
    }
  }
};

// Utility functions
function formatCurrency(amount) {
  return 'Ksh ' + amount.toLocaleString();
}

function getAuthToken() {
  return localStorage.getItem('authToken');
}

function setAuthToken(token) {
  localStorage.setItem('authToken', token);
}

function clearAuthToken() {
  localStorage.removeItem('authToken');
}

// Export for use in other files
window.HousePick = {
  addToCart,
  loadProperties,
  handleSearch,
  API,
  formatCurrency,
  getAuthToken,
  setAuthToken,
  clearAuthToken
};
