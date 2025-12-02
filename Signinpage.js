

document.addEventListener("DOMContentLoaded", function() {
  // Configuration object for page elements and their redirect URLs
  const pageConfig = {
      backButton: { id: "back", url: "Main.html", animation: "rotate(90deg)" },
      ownerSignin: { id: "SigninOw", url: "Register owner.html", animation: "translateX(20px)" },
      customerSignin: { id: "SigninCu", url: "Registercustomer.html", animation: "translateX(20px)" }
  };

  // Function to handle redirect with animation
  function handleRedirect(elementId, config) {
      const element = document.getElementById(elementId);
      if (!element) return;

      element.style.transition = "all 0.3s ease";
      element.style.transform = config.animation;
      element.style.opacity = "0.7";

      setTimeout(() => {
          window.location.href = config.url;
      }, 300);
  }

  // Initialize all event listeners
  function initializePage() {
      // Back button
      const backButton = document.getElementById(pageConfig.backButton.id);
      if (backButton) {
          backButton.addEventListener("click", () => {
              handleRedirect(pageConfig.backButton.id, pageConfig.backButton);
          });
      }

      // Sign-in options
      [pageConfig.ownerSignin, pageConfig.customerSignin].forEach(option => {
          const element = document.getElementById(option.id);
          if (element) {
              element.addEventListener("click", () => {
                  handleRedirect(option.id, option);
              });

              // Add hover effect
              element.addEventListener("mouseenter", () => {
                  element.style.transform = "translateX(5px)";
              });
              element.addEventListener("mouseleave", () => {
                  element.style.transform = "translateX(0)";
              });
          }
      });

      // Add ripple effect to sign-in options
      const signinOptions = document.querySelectorAll(".signin-option");
      signinOptions.forEach(option => {
          option.addEventListener("click", function(e) {
              const ripple = document.createElement("span");
              ripple.classList.add("ripple");
              
              const rect = this.getBoundingClientRect();
              const size = Math.max(rect.width, rect.height);
              
              ripple.style.width = ripple.style.height = `${size}px`;
              ripple.style.left = `${e.clientX - rect.left - size/2}px`;
              ripple.style.top = `${e.clientY - rect.top - size/2}px`;
              
              this.appendChild(ripple);
              
              setTimeout(() => {
                  ripple.remove();
              }, 600);
          });
      });
  }

  // Start the page
  initializePage();
});