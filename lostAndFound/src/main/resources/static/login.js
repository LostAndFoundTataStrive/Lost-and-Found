
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();

    // Get values from the form
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    const message = document.getElementById("message");

    // Check whether all fields are filled
    if (email === "" || password === "" || role === "") {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
        return;
    }

    // Basic password validation
    if (password.length < 8) {
        message.style.color = "red";
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    // Temporary success message
    message.style.color = "green";
    message.textContent = "Login form validated successfully!";

});
