// Simple authentication (for demo purposes, using hardcoded credentials)
const validEmail = "user@example.com";
const validPassword = "password123";

// Handle login form submission
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const rememberMe = document.getElementById("remember-me").checked;

    if (email === validEmail && password === validPassword) {
        // Successful login
        alert("Login successful! Welcome back!");
        if (rememberMe) {
            alert("Your login details will be remembered.");
        }
        // Redirect to the cuisine selector page (or another page)
        window.location.href = "cuisine-selector.html"; // Replace with actual page
    } else {
        alert("Invalid email or password. Please try again.");
    }
});

// Toggle password visibility
const passwordInput = document.getElementById("password");
const showPassword = document.querySelector(".show-password");

showPassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        showPassword.textContent = "👁️‍🗨️";
    } else {
        passwordInput.type = "password";
        showPassword.textContent = "👁️";
    }
});

// Handle Google sign-in (mock implementation)
document.getElementById("google-signin").addEventListener("click", function () {
    const useGoogle = confirm("Would you like to sign in with your Google account?");
    if (useGoogle) {
        // In a real app, this would trigger Google's OAuth flow
        const googleEmail = prompt("Please enter your Google email (for demo purposes):");
        if (googleEmail) {
            alert(`Signed in with Google using ${googleEmail}!`);
            // Redirect to the cuisine selector page (or another page)
            window.location.href = "cuisine-selector.html"; // Replace with actual page
        } else {
            alert("Google sign-in cancelled.");
        }
    }
});

// Handle forgot password (mock implementation)
document.querySelector(".forgot-password").addEventListener("click", function (e) {
    e.preventDefault();
    const email = prompt("Please enter your email to reset your password:");
    if (email) {
        alert(`A password reset link has been sent to ${email}.`);
    }
});