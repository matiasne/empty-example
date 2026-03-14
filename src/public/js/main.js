/**
 * Main JavaScript file for Projecto Vacio
 */

// API Status Check Function
async function checkAPIStatus() {
  const resultDiv = document.getElementById('api-result');
  
  try {
    // Show loading state
    resultDiv.innerHTML = '<p style="text-align: center; color: #6c757d;">Loading...</p>';
    
    // Fetch API status
    const response = await fetch('/api/status');
    const data = await response.json();
    
    // Display results
    resultDiv.innerHTML = `
      <h4 style="color: #28a745; margin-bottom: 1rem;">✓ API Status: ${data.status}</h4>
      <pre>${JSON.stringify(data, null, 2)}</pre>
    `;
  } catch (error) {
    resultDiv.innerHTML = `
      <h4 style="color: #e74c3c; margin-bottom: 1rem;">✗ Error</h4>
      <p style="color: #6c757d;">Failed to connect to API: ${error.message}</p>
    `;
  }
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// Add active class to current page in navigation
document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });
});

// Console welcome message
console.log('%c🚀 Projecto Vacio', 'font-size: 20px; font-weight: bold; color: #3498db;');
console.log('%cWelcome to the developer console!', 'font-size: 14px; color: #2c3e50;');
console.log('%cCheck out the API at /api/status', 'font-size: 12px; color: #6c757d;');

// Theme Switcher
document.addEventListener('DOMContentLoaded', () => {
  const themeSwitch = document.getElementById('checkbox');
  const currentTheme = localStorage.getItem('theme');

  if (currentTheme) {
    document.body.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
      themeSwitch.checked = true;
    }
  }

  themeSwitch.addEventListener('change', (e) => {
    if (e.target.checked) {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  });
});
