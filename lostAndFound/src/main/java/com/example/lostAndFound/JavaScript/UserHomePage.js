
document.addEventListener("DOMContentLoaded", () => {
    loadUserDashboard();
});

async function loadUserDashboard() {
    let backendItems = [];

    try {
        const [lostRes, foundRes] = await Promise.all([
            fetch(`${API_BASE_URL}/lost/all`),
            fetch(`${API_BASE_URL}/found/all`)
        ]);

        const lostData = lostRes.ok ? await lostRes.json() : [];
        const foundData = foundRes.ok ? await foundRes.json() : [];

        const formattedLost = lostData.map(item => ({
            id: `#L-${item.lostReportId || item.id}`,
            name: item.itemName,
            category: item.category ? item.category.categoryName : "General",
            location: item.location ? item.location.locationName : "Campus",
            type: "Lost",
            status: item.status || "Pending",
            date: item.lostDate || item.createdAt || "2026-12-14"
        }));

        const formattedFound = foundData.map(item => ({
            id: `#F-${item.foundReportId || item.id}`,
            name: item.itemName,
            category: item.category ? item.category.categoryName : "General",
            location: item.location ? item.location.locationName : "Campus",
            type: "Found",
            status: item.status || "Available",
            date: item.foundDate || item.createdAt || "2026-12-14"
        }));

        backendItems = [...formattedLost, ...formattedFound];
    } catch (error) {
        console.warn("Using local reports:", error);
    }

    // Merge localStorage items if backend returned empty or offline
    const localItems = JSON.parse(localStorage.getItem("laf_user_reports") || "[]");
    const allItems = backendItems.length > 0 ? backendItems : localItems;

    updateStats(allItems);
    renderItemsTable(allItems);
}

function updateStats(items) {
    const lostCount = items.filter(i => i.type === "Lost").length;
    const foundCount = items.filter(i => i.type === "Found").length;
    const claimCount = items.filter(i => i.status === "Claimed" || i.status === "Pending").length;

    const lostEl = document.getElementById("lostCount");
    const foundEl = document.getElementById("foundCount");
    const claimEl = document.getElementById("claimCount");

    if (lostEl) lostEl.textContent = lostCount;
    if (foundEl) foundEl.textContent = foundCount;
    if (claimEl) claimEl.textContent = claimCount;
}

function renderItemsTable(items) {
    const tbody = document.getElementById("itemsTableBody");
    if (!tbody) return;

    if (items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#64748b; padding:20px;">No items reported yet.</td></tr>`;
        return;
    }

    tbody.innerHTML = items
        .map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>${item.location}</td>
                <td>
                    <span class="badge ${item.type === "Lost" ? "badge-lost" : "badge-found"}">
                        ${item.type}
                    </span>
                </td>
                <td>${item.status}</td>
                <td>${item.date}</td>
            </tr>
        `)
        .join("");
}

function filterTable() {
    const filter = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#itemsTableBody tr");

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(filter) ? "" : "none";
    });
}