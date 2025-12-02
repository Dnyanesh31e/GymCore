// document.addEventListener("DOMContentLoaded", function () {
//     // Get the button element
//     const loginButton = document.getElementById("log");
  
//     // Add event listener to redirect when clicked
//     loginButton.addEventListener("click", function () {
//         window.location.href = "Loginowner.html";  // Redirect to login page
//     });
//   });

//   document.addEventListener("DOMContentLoaded", function () {
//     // Get the button element
//     const loginButton = document.getElementById("button");
  
//     // Add event listener to redirect when clicked
//     loginButton.addEventListener("click", function () {
//         window.location.href = "Main.html";  // Redirect to login page
//     });
//   });

//   document.addEventListener("DOMContentLoaded", function () {
//     // Get the button element
//     const loginButton = document.getElementById("log");
  
//     // Add event listener to redirect when clicked
//     loginButton.addEventListener("click", function () {
//         window.location.href = "Loginowner.html";  // Redirect to login page
//     });
//   });

document.addEventListener("DOMContentLoaded", function() {
  // Page elements
  const elements = {
      closeButton: document.getElementById("closeButton"),
      ownerLogin: document.getElementById("ownerLogin"),
      customerLogin: document.getElementById("customerLogin")
  };

  // Redirect function with animation
  function redirectWithAnimation(element, url) {
      if (!element || !url) return;
      
      element.style.transform = "translateX(20px)";
      element.style.opacity = "0.7";
      
      setTimeout(() => {
          window.location.href = url;
      }, 300);
  }

  // Event listeners
  elements.closeButton?.addEventListener("click", () => {
      elements.closeButton.style.transform = "rotate(90deg)";
      setTimeout(() => {
          window.location.href = "Main.html";
      }, 300);
  });

  elements.ownerLogin?.addEventListener("click", () => {
      redirectWithAnimation(elements.ownerLogin, "Loginowner.html");
  });

  elements.customerLogin?.addEventListener("click", () => {
      redirectWithAnimation(elements.customerLogin, "Logincustomer.html");
  });

  // Add ripple effect to login options
  function createRipple(event) {
      const button = event.currentTarget;
      const circle = document.createElement("span");
      const diameter = Math.max(button.clientWidth, button.clientHeight);
      const radius = diameter / 2;
      
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
      circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
      circle.classList.add("ripple");
      
      const ripple = button.getElementsByClassName("ripple")[0];
      if (ripple) {
          ripple.remove();
      }
      
      button.appendChild(circle);
  }

  // Add ripple effect to all login options
  const loginOptions = document.querySelectorAll(".login-option");
  loginOptions.forEach(option => {
      option.addEventListener("click", createRipple);
  });
});