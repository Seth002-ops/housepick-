// Dashboard utilities and functions

// Simulate user login check
function checkAuth() {
  const token = localStorage.getItem('authToken');
  if (!token) {
    window.location.href = '../pages/login.html';
  }
}

// Get current user from localStorage
function getCurrentUser() {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

// Set current user
function setCurrentUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}

// Logout
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
  }
}

// Format date
function formatDate(dateString) {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

// Show notification
function showNotification(message, type = 'success') {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 5px;
    font-weight: 600;
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
  `;
  
  if (type === 'success') {
    notif.style.backgroundColor = '#10B981';
    notif.style.color = 'white';
  } else if (type === 'error') {
    notif.style.backgroundColor = '#DC2626';
    notif.style.color = 'white';
  } else if (type === 'warning') {
    notif.style.backgroundColor = '#F97316';
    notif.style.color = 'white';
  }
  
  notif.textContent = message;
  document.body.appendChild(notif);
  
  setTimeout(() => {
    notif.remove();
  }, 3000);
}

// Add animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);

// Check auth on page load
document.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  
  // Add logout functionality to all logout buttons
  document.querySelectorAll('a[href="#"]').forEach(link => {
    if (link.textContent.includes('Logout')) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        logout();
      });
    }
  });
});

// Export functions
window.Dashboard = {
  checkAuth,
  getCurrentUser,
  setCurrentUser,
  logout,
  formatDate,
  showNotification
};
