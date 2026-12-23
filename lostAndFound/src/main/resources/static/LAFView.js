
const loadItems = async () => {
    try {
        const response = await fetch("http://localhost:8080/lostandfound/all");

        const data = await response.json();

        const table = document.querySelector("table");

        table.innerHTML = `
            <thead>
                <tr>
                    <th>Item ID</th>
                    <th>Item Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Lost or Found</th>
                    <th>Status</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
                ${data.map(item => `
                    <tr>
                        <td>${item.itemId}</td>
                        <td>${item.itemName}</td>
                        <td>${item.category}</td>
                        <td>${item.location}</td>
                        <td>${item.lostOrFound}</td>
                        <td>${item.status}</td>
                        <td>${item.date}</td>
                    </tr>
                `).join("")}
            </tbody>
        `;

    } catch (error) {
        console.log("Error loading items:", error);
    }
};

const filterTable = () => {
    const input = document.getElementById("searchInput").value.toLowerCase();

    const rows = document.querySelectorAll("table tbody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();

        row.style.display = text.includes(input) ? "" : "none";
    });
};

window.onload = loadItems;
