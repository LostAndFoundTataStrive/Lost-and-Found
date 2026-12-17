const accountTypeRadios = document.querySelectorAll('input[name="accountType"]');
const registerLink = document.getElementById("registerLink");
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const messageEl = document.getElementById("message");

const ROUTES = {
    USER: {
        dashboard: "UserHomePage.html",
        register: "register-user.html"
    },
    ORGANIZATION: {
        dashboard: "OrganizationHome.html",
        register: "register-organization.html"
    }
};

function getSelectedAccountType() {
    const selected = document.querySelector('input[name="accountType"]:checked');
    return selected ? selected.value : "USER";
}

function updateRegisterLink() {
    const accountType = getSelectedAccountType();
    const routeConfig = ROUTES[accountType] || ROUTES.USER;
    if (registerLink) {
        registerLink.href = routeConfig.register;
    }
}

function handleLoginSubmit(event) {
    event.preventDefault();

    const accountType = getSelectedAccountType();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const routeConfig = ROUTES[accountType] || ROUTES.USER;

    messageEl.style.color = "red";
    messageEl.textContent = "";

    if (email === "" || password === "") {
        messageEl.textContent = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        messageEl.textContent = "Please enter a valid email address.";
        return;
    }

    localStorage.setItem("accountType", accountType);
    localStorage.setItem("userEmail", email);

    console.log("Account Type:", accountType, "Target:", routeConfig.dashboard);

    messageEl.style.color = "green";
    messageEl.textContent = "Login successful! Redirecting...";

    setTimeout(() => {
        window.location.assign(routeConfig.dashboard);
    }, 600);
}

accountTypeRadios.forEach((radio) => {
    radio.addEventListener("change", updateRegisterLink);
});

if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
}

updateRegisterLink();