// Simple authentication (for demo purposes, using hardcoded credentials)
const validUsername = "user";
const validPassword = "password123";

// Handle login form submission
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === validUsername && password === validPassword) {
        // Hide auth container and show cuisine selector
        document.getElementById("auth-container").style.display = "none";
        document.getElementById("cuisine-container").style.display = "block";
    } else {
        alert("Invalid username or password. Please try again.");
    }
});

// Handle cuisine selection
const cuisineButtons = document.querySelectorAll(".cuisine-btn");
cuisineButtons.forEach(button => {
    button.addEventListener("click", function () {
        button.classList.toggle("selected");
    });
});

// Handle submit button
document.getElementById("submit-btn").addEventListener("click", function () {
    const selectedCuisines = [];
    cuisineButtons.forEach(button => {
        if (button.classList.contains("selected")) {
            selectedCuisines.push(button.textContent);
        }
    });

    if (selectedCuisines.length === 0) {
        alert("Please select at least one cuisine!");
    } else {
        const confirmation = confirm(`You selected: ${selectedCuisines.join(", ")}. Confirm your selection?`);
        if (confirmation) {
            alert("Thank you for your selection! Enjoy your culinary journey!");
            // Reset selections
            cuisineButtons.forEach(button => button.classList.remove("selected"));
        }
    }
});