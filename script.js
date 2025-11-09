// ===== THEME SWITCHER FUNCTIONALITY =====
// This script initializes theme before page load to prevent flash of unstyled content

/**
 * Loads the saved theme preference from localStorage
 * @returns {string} 'dark' for dark mode, 'light' for light mode
 */
function loadTheme() {
  // Check if localStorage is available
  if (typeof(Storage) !== "undefined") {
    // Retrieve saved theme preference
    const savedTheme = localStorage.getItem('theme');
    
    // Return saved theme or default to 'light'
    return savedTheme || 'light';
  } else {
    // Fallback to light theme if localStorage is not available
    console.warn('localStorage is not supported. Using default light theme.');
    return 'light';
  }
}

/**
 * Saves the current theme preference to localStorage
 * @param {string} theme - The theme to save ('dark' or 'light')
 */
function saveTheme(theme) {
  // Check if localStorage is available
  if (typeof(Storage) !== "undefined") {
    try {
      // Save theme preference to localStorage
      localStorage.setItem('theme', theme);
    } catch (error) {
      console.error('Error saving theme to localStorage:', error);
    }
  } else {
    console.warn('localStorage is not supported. Theme preference will not be saved.');
  }
}

/**
 * Applies the theme to the document by setting data-theme attribute
 * @param {string} theme - The theme to apply ('dark' or 'light')
 */
function applyTheme(theme) {
  // Set the data-theme attribute on the document element
  document.documentElement.setAttribute('data-theme', theme);
  
  // Update theme toggle button icon
  updateThemeIcon(theme);
}

/**
 * Updates the theme toggle button icon based on current theme
 * @param {string} theme - The current theme ('dark' or 'light')
 */
function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = themeToggle?.querySelector('.fa-sun');
  const moonIcon = themeToggle?.querySelector('.fa-moon');
  
  if (sunIcon && moonIcon) {
    if (theme === 'dark') {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    } else {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    }
  }
}

/**
 * Toggles between dark and light themes
 */
function toggleTheme() {
  // Get current theme
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  
  // Determine new theme (toggle)
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  // Apply the new theme
  applyTheme(newTheme);
  
  // Save the new theme preference
  saveTheme(newTheme);
  
  // Add a subtle animation to the toggle button
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
      themeToggle.style.transform = 'scale(1)';
    }, 150);
  }
}

// ===== INITIALIZE THEME IMMEDIATELY =====
// Execute theme initialization immediately to prevent flash of unstyled content
(function initializeTheme() {
  const savedTheme = loadTheme();
  applyTheme(savedTheme);
})();

// ===== SETUP EVENT LISTENER WHEN DOM IS LOADED =====
document.addEventListener('DOMContentLoaded', function() {
  // Get the theme toggle button
  const themeToggle = document.getElementById('theme-toggle');
  
  // Add click event listener to the theme toggle button
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
});

// ===== DOM MANIPULATION - REQUIREMENT A: CONTENT SWITCHER =====
// This section handles toggling between problem statement and solution

// Get the button and content element for the problem/solution toggle
const toggleButton = document.getElementById('toggle-content-btn');
const dynamicContent = document.getElementById('dynamic-content');

// Store both versions of content
const problemContent = `
  <h3><i class="fas fa-exclamation-triangle"></i> The Problem</h3>
  <p>
    As SMS usage continues to grow globally, so do smishing attacks. These fraudulent text messages 
    trick individuals into revealing confidential information or clicking malicious links. Many users, 
    especially those less familiar with digital threats, struggle to identify deceptive messages, 
    putting personal data, finances, and privacy at significant risk.
  </p>
  <p>
    Current solutions often rely on blacklisting known malicious URLs, but this approach fails to 
    detect new or evolving threats. There's a critical need for a proactive, intelligent system 
    that can identify potential smishing attempts in real-time.
  </p>
`;

const solutionContent = `
  <h3><i class="fas fa-lightbulb"></i> Our Solution</h3>
  <p>
    Our project develops a mobile-based detection system that automatically scans text 
    messages, identifies suspicious keywords or URLs, and alerts users before they engage with 
    potentially harmful content.
  </p>
  <p>
    The system utilizes a database-driven keyword detection method to identify potential smishing 
    messages in real time. By matching text content against a regularly updated list of known scam-related
    keywords and URLs, it ensures efficient and reliable protection without affecting user privacy or device
    performance.
  </p>
`;

// Track current state (true = showing problem, false = showing solution)
let showingProblem = true;

// Add event listener to the toggle button
toggleButton.addEventListener('click', function() {
  // Toggle content based on current state
  if (showingProblem) {
    // Switch to solution view
    dynamicContent.innerHTML = solutionContent;
    toggleButton.textContent = 'Show Problem';
    toggleButton.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Show Problem';
  } else {
    // Switch back to problem view
    dynamicContent.innerHTML = problemContent;
    toggleButton.textContent = 'Show Solution';
    toggleButton.innerHTML = '<i class="fas fa-lightbulb"></i> Show Solution';
  }
  
  // Toggle the state
  showingProblem = !showingProblem;
  
  // Add a smooth fade-in animation
  dynamicContent.style.opacity = '0';
  setTimeout(function() {
    dynamicContent.style.opacity = '1';
  }, 50);
});


// ===== DOM MANIPULATION - REQUIREMENT B: TABBED INTERFACE =====
// This section creates an interactive FAQ/tabbed content system

// Get all tab buttons and content panels
const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('.tab-panel');

// Add click event listeners to each tab button
tabButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    // Get the target tab from the data attribute
    const targetTab = this.getAttribute('data-tab');
    
    // Remove 'active' class from all buttons
    tabButtons.forEach(function(btn) {
      btn.classList.remove('active');
    });
    
    // Add 'active' class to clicked button
    this.classList.add('active');
    
    // Hide all tab panels
    tabPanels.forEach(function(panel) {
      panel.classList.remove('active');
    });
    
    // Show the target panel
    const targetPanel = document.getElementById(targetTab);
    if (targetPanel) {
      targetPanel.classList.add('active');
    }
  });
});


// ===== EXPANDABLE FAQ SECTION =====
// This creates collapsible FAQ items for better user experience

// Get all FAQ items
const faqItems = document.querySelectorAll('.faq-item');

// Add click event to each FAQ question
faqItems.forEach(function(item) {
  const question = item.querySelector('.faq-question');
  
  question.addEventListener('click', function() {
    // Check if this item is already active
    const isActive = item.classList.contains('active');
    
    // Close all FAQ items
    faqItems.forEach(function(faq) {
      faq.classList.remove('active');
    });
    
    // If it wasn't active, open it
    if (!isActive) {
      item.classList.add('active');
    }
  });
});


// ===== SMOOTH SCROLL FOR NAVIGATION =====
// Enhances user experience with smooth scrolling

const navLinks = document.querySelectorAll('nav a[href^="#"]');

navLinks.forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


// ===== DYNAMIC STATISTICS COUNTER =====
// Animates statistics numbers on the homepage

function animateCounter(element, target, duration) {
  let current = 0;
  const increment = target / (duration / 16); // 60 FPS
  
  const timer = setInterval(function() {
    current += increment;
    if (current >= target) {
      element.textContent = target + '%';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + '%';
    }
  }, 16);
}

// Initialize counters when page loads
window.addEventListener('load', function() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(function(stat) {
    const text = stat.textContent;
    // Check if it's a percentage
    if (text.includes('%')) {
      const value = parseInt(text);
      stat.textContent = '0%';
      // Add a small delay before animating
      setTimeout(function() {
        animateCounter(stat, value, 2000);
      }, 500);
    }
  });
});

