// Main application JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('Projecto Vacio initialized!');

  // Test API button functionality
  const testBtn = document.getElementById('testBtn');
  const apiResponse = document.getElementById('apiResponse');

  if (testBtn && apiResponse) {
    testBtn.addEventListener('click', async () => {
      testBtn.disabled = true;
      testBtn.textContent = 'Testing...';

      try {
        const response = await fetch('/api/hello');
        const data = await response.json();

        if (response.ok) {
          apiResponse.className = 'api-response show success';
          apiResponse.innerHTML = `
            <strong>✓ API Connection Successful!</strong>
            <pre>${JSON.stringify(data, null, 2)}</pre>
          `;
        } else {
          throw new Error('API request failed');
        }
      } catch (error) {
        apiResponse.className = 'api-response show error';
        apiResponse.innerHTML = `
          <strong>✗ API Connection Failed</strong>
          <p>${error.message}</p>
        `;
      } finally {
        testBtn.disabled = false;
        testBtn.textContent = 'Test API';
      }
    });
  }

  // Add smooth scroll behavior for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });

    // Image Modal Functionality
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("img01");
  const captionText = document.getElementById("caption");
  const closeBtn = document.getElementsByClassName("close")[0];

  document.querySelectorAll('.image-gallery img').forEach(image => {
    image.addEventListener('click', function() {
      modal.style.display = "block";
      modalImg.src = this.src;
      captionText.innerHTML = this.alt;
    });
  });

  // Close the modal when the close button is clicked
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = "none";
    });
  }

  // Close the modal when clicking anywhere outside the image
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    });
  }

  // Log application info
  console.log('%c Projecto Vacio ', 'background: #3498db; color: white; font-size: 20px; padding: 10px;');
  console.log('Ready to build something amazing!');
});

// Example: Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    console.log('Window resized:', {
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, 250);
});

// Example: Utility functions
const utils = {
  // Format date
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  },

  // Debounce function
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Show notification (example)
  showNotification: (message, type = 'info') => {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // You can implement a custom notification system here
  },
};

// Export utils for use in other scripts
window.utils = utils;
