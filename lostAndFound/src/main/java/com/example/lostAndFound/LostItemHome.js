
// Get HTML elements
const detailsList = document.getElementById("detailsList");
const lostItemList = document.getElementById("lostItemList");

// Lost Item Details
const lostItems = [
    // Example:
    // {
    //     name: "Rakshita",
    //     itemName: "Black Wallet",
    //     category: "Wallet",
    //     location: "Cafeteria"
    // }
];

// Display Details
function displayLostItems() {

    detailsList.innerHTML = "";
    lostItemList.innerHTML = "";

    // Check whether data is empty
    if (lostItems.length === 0) {

        detailsList.innerHTML = `
            <div class="empty-message">
                Empty
            </div>
        `;

        lostItemList.innerHTML = `
            <div class="empty-message">
                No Lost Items Available
            </div>
        `;

        return;
    }

    // Display each lost item
    lostItems.forEach((item, index) => {

        // Details Section
        const detailsRow = document.createElement("div");

        detailsRow.className = "details-row";

        detailsRow.innerHTML = `
            <span>${index + 1}</span>
            <span>${item.name}</span>
        `;

        detailsList.appendChild(detailsRow);


        // Lost Item Section
        const itemCard = document.createElement("div");

        itemCard.className = "item-card";

        itemCard.innerHTML = `
            <h3>${item.itemName}</h3>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Location:</strong> ${item.location}</p>
        `;

        lostItemList.appendChild(itemCard);

    });

}

// Call Function
displayLostItems();
