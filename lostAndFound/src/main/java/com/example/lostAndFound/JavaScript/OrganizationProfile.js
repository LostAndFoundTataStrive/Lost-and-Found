
const profileForm = document.getElementById("profileForm");
const logoutButton = document.getElementById("logoutButton");
const message = document.getElementById("message");

function loadProfile() {

    const savedData = localStorage.getItem("organizationData");

    if (savedData) {

        const data = JSON.parse(savedData);

        document.getElementById("organizationId").value =
            data.organizationId;

        document.getElementById("name").value =
            data.name;

        document.getElementById("organizationType").value =
            data.organizationType;

        document.getElementById("emailDomain").value =
            data.emailDomain;

        document.getElementById("address").value =
            data.address;

        document.getElementById("status").value =
            data.status;

        document.getElementById("createdAt").value =
            data.createdAt;
    }
}

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!profileForm.checkValidity()) {
        profileForm.reportValidity();
        return;
    }

    const existingData =
        localStorage.getItem("organizationData");

    const previousData = existingData
        ? JSON.parse(existingData)
        : null;

    const organizationData = {

        organizationId: previousData
            ? previousData.organizationId
            : "ORG" + Date.now(),

        name: document.getElementById("name").value.trim(),

        organizationType:
        document.getElementById("organizationType").value,

        emailDomain:
            document.getElementById("emailDomain").value.trim(),

        address:
            document.getElementById("address").value.trim(),

        status: previousData
            ? previousData.status
            : "ACTIVE",

        createdAt: previousData
            ? previousData.createdAt
            : new Date().toISOString().split("T")[0]
    };

    localStorage.setItem(
        "organizationData",
        JSON.stringify(organizationData)
    );

    document.getElementById("organizationId").value =
        organizationData.organizationId;

    document.getElementById("status").value =
        organizationData.status;

    document.getElementById("createdAt").value =
        organizationData.createdAt;

    message.textContent =
        "Organization details saved successfully!";

    message.style.color = "green";

});

logoutButton.addEventListener("click", function() {

    const confirmLogout =
        confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        window.location.href = "OrganizationLogin.html";
    }

});


