// ====== THEME TOGGLING ======
const html = document.documentElement;
const modeButtons = document.querySelectorAll('.theme-toggle');

function toggleMode(e) {
    e.preventDefault();
    const isDark = html.classList.toggle("dark-mode");
    
    if (isDark) {
        html.classList.remove("light-mode");
        localStorage.setItem("theme", "dark");
        modeButtons.forEach(button => {
            button.querySelector("i").classList.replace("fa-moon", "fa-sun");
        });
    } else {
        html.classList.add("light-mode");
        html.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
        modeButtons.forEach(button => {
            button.querySelector("i").classList.replace("fa-sun", "fa-moon");
        });
    }
}

function applyTheme() {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
        html.classList.add("dark-mode");
        modeButtons.forEach(button => {
            button.querySelector("i").classList.replace("fa-moon", "fa-sun");
        });
    } else {
        html.classList.add("light-mode");
    }
}

// ====== GOOGLE TRANSLATE ======
function googleTranslateElementInit() {
    try {
        const savedLang = localStorage.getItem('vws-lang') || 'en';
        new google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'de,en,es,fr,it',
            layout: google.translate.TranslateElement.InlineLayout.SIMPLE
        }, 'google_translate_element');

        // Hide Google's default elements
        const style = document.createElement('style');
        style.textContent = `
            .goog-te-banner-frame, .goog-te-combo, .skiptranslate { 
                display: none !important; 
                visibility: hidden !important; 
            }
            body { top: 0 !important; }
        `;
        document.head.appendChild(style);

        // Restore saved language
        if (savedLang !== 'en') {
            setTimeout(() => {
                const select = document.querySelector('.goog-te-combo');
                if (select) {
                    select.value = savedLang;
                    select.dispatchEvent(new Event('change'));
                }
            }, 1000);
        }
    } catch (error) {
        console.error("Google Translate initialization failed:", error);
    }
}

function handleLanguageSelection(lang) {
    localStorage.setItem('vws-lang', lang);
    document.cookie = `googtrans=/en/${lang}; path=/; Secure; SameSite=Lax`;
    location.reload();
}

// ====== MODAL HANDLING ======
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "block";
        setTimeout(() => {
            modal.style.opacity = "1";
        }, 10);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.opacity = "0";
        setTimeout(() => {
            modal.style.display = "none";
        }, 300);
    }
}
// Add to signup.js
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    
    if (!email || !password) {
        e.preventDefault();
        showLoginError("Please fill in all fields");
    }
});

function showLoginError(message) {
    const messageDiv = document.getElementById("loginMessages");
    messageDiv.innerHTML = `<p class="login-error">${message}</p>`;
    setTimeout(() => {
        messageDiv.innerHTML = '';
    }, 5000);
}
// Add to your existing signup.js
function validateLogin() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    
    if (!email || !password) {
        showLoginError("Please fill in all fields");
        return false;
    }
    return true;
}

function showLoginError(message) {
    const messageDiv = document.getElementById("loginMessages");
    messageDiv.innerHTML = `<p class="login-error">${message}</p>`;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageDiv.innerHTML = '';
    }, 5000);
}

// Update your form submission to use this validation
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    if (!validateLogin()) {
        e.preventDefault();
    }
});

// ====== FORM VALIDATION ======
function validateSignup() {
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm_password");
    
    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
        return false;
    }
    return true;
}

// ====== LANGUAGE DROPDOWN ======
function initializeLanguageDropdown() {
    document.querySelectorAll('.language-toggle').forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const menu = this.nextElementSibling;
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.language-dropdown')) {
            document.querySelectorAll('.language-menu').forEach(menu => {
                menu.style.display = 'none';
            });
        }
    });
}

// ====== FLASH MESSAGE HANDLING ======
let flashMessageTimeouts = [];

function clearAllFlashMessages() {
    // Clear any pending timeouts
    flashMessageTimeouts.forEach(timeout => clearTimeout(timeout));
    flashMessageTimeouts = [];
    
    // Remove all flash messages immediately
    document.querySelectorAll(".login_error, .signup_error, .success").forEach(msg => {
        if (msg.parentNode) msg.remove();
    });
    
    // Clear modal contents and close if empty
    document.querySelectorAll('.modal').forEach(modal => {
        const flashes = modal.querySelectorAll(".login_error, .signup_error, .success");
        flashes.forEach(msg => msg.remove());
        
        if (flashes.length > 0 && modal.querySelectorAll(".login_error, .signup_error, .success").length === 0) {
            closeModal(modal.id);
        }
    });
}

// Modify the handleFlashMessages function
function handleFlashMessages() {
    clearAllFlashMessages();
    const messages = document.querySelectorAll(".login-error, .signup_error, .success");
    
    messages.forEach(message => {
        message.style.transition = "opacity 0.5s ease";
        message.style.opacity = "1";

        // Show relevant modal if needed
        if (message.classList.contains("login-error")) {
            openModal("loginModal");
        } else if (message.classList.contains("signup_error")) {
            openModal("signupModal");
        }
        
        const timeoutId = setTimeout(() => {
            message.style.opacity = "0";
            setTimeout(() => {
                if (message.parentNode) message.remove();
            }, 500);
        }, 5000);
        
        flashMessageTimeouts.push(timeoutId);
    });
}

// ====== LOGOUT HANDLING ======
function handleLogout(e) {
    if (e) e.preventDefault();
    clearAllFlashMessages();
    // Perform actual logout (redirect to server endpoint)
    window.location.href = "/logout";
}

function setupLogoutHandler() {
    document.querySelectorAll('[data-action="logout"]').forEach(button => {
        button.addEventListener('click', handleLogout);
    });
}

// ====== MAIN INITIALIZATION ======
function initializeEventListeners() {
    // Theme Handling
    modeButtons.forEach(button => {
        button.addEventListener('click', toggleMode);
    });

    // Language Selection
    document.querySelectorAll('[data-lang]').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            handleLanguageSelection(this.dataset.lang);
        });
    });

    // Modal Handling
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains("modal")) {
            closeModal(event.target.id);
        }
    });

    // Logout Handling
    setupLogoutHandler();
}

function cleanupEventListeners() {
    modeButtons.forEach(button => {
        button.removeEventListener('click', toggleMode);
    });
    
    document.querySelectorAll('[data-lang]').forEach(item => {
        item.removeEventListener('click', handleLanguageSelection);
    });
    
    window.removeEventListener('click', closeModal);
}

// ====== DOCUMENT READY ======
document.addEventListener("DOMContentLoaded", function() {
    // Apply theme
    applyTheme();
    
    // Initialize all functionality
    initializeEventListeners();
    initializeLanguageDropdown();
    handleFlashMessages();
    
    // Initialize Google Translate if available
    if (typeof google !== 'undefined' && google.translate) {
        googleTranslateElementInit();
    }
});

// Cleanup when navigating away
window.addEventListener('beforeunload', function() {
    cleanupEventListeners();
});

// Chatbot functionality
document.addEventListener("DOMContentLoaded", function() {
    // DOM Elements
    const chatbotToggle = document.getElementById("chatbot-toggle");
    const chatbotUI = document.getElementById("chatbot-ui");
    const chatbotClose = document.getElementById("chatbot-close");
    const chatbotInput = document.getElementById("chatbot-input-field");
    const chatbotSendBtn = document.getElementById("chatbot-send-btn");
    const chatbotMessages = document.getElementById("chatbot-messages");
    const quickQuestionBtns = document.querySelectorAll(".quick-question-btn");
  
    // Toggle chatbot UI
    chatbotToggle.addEventListener("click", function() {
      chatbotUI.style.display = chatbotUI.style.display === "flex" ? "none" : "flex";
      if (chatbotUI.style.display === "flex") {
        chatbotInput.focus();
      }
    });
  
    // Close chatbot UI
    chatbotClose.addEventListener("click", function() {
      chatbotUI.style.display = "none";
    });
  
    // Send message when button is clicked
    chatbotSendBtn.addEventListener("click", sendMessage);
  
    // Send message when Enter is pressed
    chatbotInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        sendMessage();
      }
    });
  
    // Quick question buttons
    quickQuestionBtns.forEach(btn => {
      btn.addEventListener("click", function() {
        const question = this.getAttribute("data-question");
        addMessage(question, "user");
        
        // Show typing indicator
        const typingIndicator = addTypingIndicator();
        
        // Send to Gemini API
        sendToGeminiAPI(question, typingIndicator);
      });
    });
  
    // Function to send message
    async function sendMessage() {
      const message = chatbotInput.value.trim();
      if (!message) return;
  
      // Add user message to chat
      addMessage(message, "user");
      chatbotInput.value = "";
  
      // Show typing indicator
      const typingIndicator = addTypingIndicator();
  
      // Send to Gemini API
      sendToGeminiAPI(message, typingIndicator);
    }
  
    // Function to send message to Gemini API
    async function sendToGeminiAPI(message, typingIndicator) {
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ user_input: message })
        });
  
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
  
        const data = await response.json();
        
        // Remove typing indicator and show response
        removeTypingIndicator(typingIndicator);
        addMessage(data.response, "bot");
      } catch (error) {
        removeTypingIndicator(typingIndicator);
        addMessage("Sorry, I'm having trouble connecting to Maddy. Please try again later.", "bot");
        console.error('Error:', error);
      }
    }
  
    // Function to add message to chat - MODIFIED TO PRESERVE LINE BREAKS
    function addMessage(text, sender) {
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("chatbot-message", `${sender}-message`);
    
        // Preserve line breaks and bullet points
        const formattedText = text
            .replace(/\n/g, '<br>')
            .replace(/•/g, '•');
    
        messageDiv.innerHTML = formattedText;
        chatbotMessages.appendChild(messageDiv);
        scrollToBottom();
    }
  
    // Function to add typing indicator
    function addTypingIndicator() {
      const typingDiv = document.createElement("div");
      typingDiv.classList.add("chatbot-message", "bot-message");
      typingDiv.id = "typing-indicator";
      typingDiv.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
      chatbotMessages.appendChild(typingDiv);
      scrollToBottom();
      return typingDiv;
    }
  
    // Function to remove typing indicator
    function removeTypingIndicator(indicator) {
      if (indicator && indicator.parentNode) {
        indicator.parentNode.removeChild(indicator);
      }
    }
  
    // Function to scroll to bottom of messages
    function scrollToBottom() {
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
  });
  
  // Add typing dots animation CSS
  const style = document.createElement('style');
  style.textContent = `
  @keyframes typing-dots {
    0%, 60%, 100% { opacity: 0.3; }
    30% { opacity: 1; }
  }
  
  .typing-dots {
    display: flex;
    gap: 4px;
  }
  
  .typing-dots span {
    width: 6px;
    height: 6px;
    background-color: currentColor;
    border-radius: 50%;
    display: inline-block;
    animation: typing-dots 1.4s infinite ease-in-out;
  }
  
  .typing-dots span:nth-child(1) { animation-delay: 0s; }
  .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
  .typing-dots span:nth-child(3) { animation-delay: 0.4s; }
  `;
  document.head.appendChild(style);