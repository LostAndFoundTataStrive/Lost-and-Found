const totalUsersEl = document.getElementById("totalUsers");
const lostItemsEl = document.getElementById("lostItems");
const foundItemsEl = document.getElementById("foundItems");
const claimsBody = document.getElementById("claimsBody");

function renderClaims(claims) {
    claimsBody.innerHTML = "";

    if (!claims || claims.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = `<td colspan="6" style="text-align:center; color:#64748b;">No recent claims found.</td>`;
        claimsBody.appendChild(emptyRow);
        return;
    }

    claims.forEach((claim) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${claim.userId}</td>
            <td>${claim.userName}</td>
            <td>${claim.details}</td>
            <td>${claim.type}</td>
            <td>${claim.status}</td>
            <td>${claim.claimDate}</td>
        `;
        claimsBody.appendChild(row);
    });
}

async function loadOrganizationDashboard() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch("/api/organization/dashboard", {
            headers: token ? { Authorization: `Bearer ${token}` } : {}
        });

        if (!response.ok) {
            throw new Error("Failed to fetch dashboard data");
        }

        const data = await response.json();
        totalUsersEl.textContent = data.totalUsers ?? 0;
        lostItemsEl.textContent = data.lostItems ?? 0;
        foundItemsEl.textContent = data.foundItems ?? 0;
        renderClaims(data.recentClaims || []);
    } catch (error) {
        console.warn("Backend not connected yet, showing empty state:", error);
        renderClaims([]);
    }
}

document.addEventListener("DOMContentLoaded", loadOrganizationDashboard);