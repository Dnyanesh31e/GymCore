o
document.addEventListener("DOMContentLoaded", function() {
  // Handle button clickskko
  const handleButtonClick = (buttonId, pageUrl) => {
    const button = document.getElementById(buttonId);
    if (button) {
      button.addEventListener("click", () => {
        // Add click animation
        button.style.transform = "scale(0.95)";
        setTimeout(() => {
          button.style.transform = "scale(1)";
          window.location.href = pageUrl;
        }, 200);
      });
    }
  };

  // Set up all button redirects
  handleButtonClick("loginn", "loginpage.html");
  handleButtonClick("signinn", "Signinpage.html");
  handleButtonClick("getn", "loginpage.html");

  // FAQ functionality
  const faqItems = document.querySelectorAll(".faq-item");
  ko
  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    
    question.addEventListener("click", () => {
      // Close all other open FAQs
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.querySelector(".faq-question").classList.remove("active");
          otherItem.querySelector(".faq-answer").classList.remove("show");
        }
      });
      
      // Toggle current FAQ
      question.classList.toggle("active");
      answer.classList.toggle("show");
      
      // Smooth scroll to keep FAQ in view
      if (answer.classList.contains("show")) {
        answer.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  // Header scroll effect
  const header = document.querySelector(".Main1");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
      header.style.height = "70px";
    } else {
      header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
      header.style.height = "80px";
    }
  });

  // Social media icon hover effects
  const socialIcons = document.querySelectorAll(".icon-content a");
  socialIcons.forEach(icon => {
    icon.addEventListener("mouseenter", () => {
      icon.style.transform = "translateY(-5px)";
    });
    icon.addEventListener("mouseleave", () => {
      icon.style.transform = "translateY(0)";
    });
  });

  // Animate elements when they come into view
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(".explore__card, .join__card, .faq-item");
    
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      
      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  };

  // Set initial state for animation
  document.querySelectorAll(".explore__card, .join__card, .faq-item").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.5s ease";
  });

  window.addEventListener("scroll", animateOnScroll);
  animateOnScroll(); // Run once on load
});

document.addEventListener("DOMContentLoaded", function() {
  // Check if user is logged in (from localStorage)
  const user = JSON.parse(localStorage.getItem('user'));
  const loginBtn = document.getElementById('loginn');
  const signinBtn = document.getElementById('signinn');
  const profileBtn = document.getElementById('profileBtn');
  const userNameSpan = document.getElementById('userName');

  // Function to update header based on user state
  function updateHeader() {
      if (user) {
          // User is logged in - show profile button
          loginBtn.style.display = 'none';
          signinBtn.style.display = 'none';
          profileBtn.style.display = 'flex';
          
          // Set the user's name or gym name
          const displayName = user.gymName || user.username || 'Profile';
          userNameSpan.textContent = displayName;
      } else {
          // User is not logged in - show login/signup buttons
          loginBtn.style.display = 'block';
          signinBtn.style.display = 'block';
          profileBtn.style.display = 'none';
      }
  }

  // Initialize header
  updateHeader();

  // Profile button click handler
  profileBtn.addEventListener('click', () => {
      window.location.href = 'profile.html'; // Redirect to profile page
  });

  // Rest of your existing code...
  const handleButtonClick = (buttonId, pageUrl) => {
      const button = document.getElementById(buttonId);
      if (button) {
          button.addEventListener("click", () => {
              button.style.transform = "scale(0.95)";
              setTimeout(() => {
                  button.style.transform = "scale(1)";
                  window.location.href = pageUrl;
              }, 200);
          });
      }
  };

  handleButtonClick("loginn", "loginpage.html");
  handleButtonClick("signinn", "Signinpage.html");
  handleButtonClick("getn", "loginpage.html");

  // ... rest of your existing JavaScript code
});