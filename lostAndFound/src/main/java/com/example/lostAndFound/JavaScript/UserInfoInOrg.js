
const usersBody = document.getElementById("usersBody");
const totalUsers = document.getElementById("totalUsers");
const searchInput = document.getElementById("searchInput");
const noUsersMessage = document.getElementById("noUsersMessage");

function getUsers() {

    const savedUsers = localStorage.getItem("users");

    return savedUsers ? JSON.parse(savedUsers) : [];
}

function displayUsers(users) {

    usersBody.innerHTML = "";

    totalUsers.textContent = getUsers().length;

    if (users.length === 0) {

        noUsersMessage.textContent = "No users found.";
        return;
    }

    noUsersMessage.textContent = "";

    users.forEach(user => {

        const row = document.createElement("tr");

        const userId = document.createElement("td");
        userId.textContent = user.userId || "-";

        const userName = document.createElement("td");
        userName.textContent = user.name || "-";

        const details = document.createElement("td");
        details.textContent = user.details || "-";

        const lostItems = document.createElement("td");
        lostItems.textContent = user.totalLostItems ?? 0;

        const foundItems = document.createElement("td");
        foundItems.textContent = user.totalFoundItems ?? 0;

        const status = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.textContent = user.status || "UNKNOWN";

        statusBadge.className =
            "status " +
            (user.status === "ACTIVE" ? "active" : "inactive");

        status.appendChild(statusBadge);

        row.appendChild(userId);
        row.appendChild(userName);
        row.appendChild(details);
        row.appendChild(lostItems);
        row.appendChild(foundItems);
        row.appendChild(status);

        usersBody.appendChild(row);

    });
}

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const users = getUsers();

    const filteredUsers = users.filter(user => {

        return (
            String(user.userId || "").toLowerCase().includes(searchValue) ||
            String(user.name || "").toLowerCase().includes(searchValue) ||
            String(user.details || "").toLowerCase().includes(searchValue) ||
            String(user.status || "").toLowerCase().includes(searchValue)
        );

    });

    displayUsers(filteredUsers);

});

document.getElementById("logoutButton")
    .addEventListener("click", function() {

        if (confirm("Are you sure you want to logout?")) {
            window.location.href = "OrganizationLogin.html";
        }

    });

displayUsers(getUsers());


