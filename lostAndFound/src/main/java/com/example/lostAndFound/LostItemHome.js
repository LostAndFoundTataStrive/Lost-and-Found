
const form = document.getElementById("lostItemForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values

    let itemName = document.getElementById("itemName").value;
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value;
    let lostDate = document.getElementById("lostDate").value;
    let location = document.getElementById("location").value;
    let contact = document.getElementById("contact").value;

    let itemImage = document.getElementById("itemImage").files[0];

    // Create lost item object

    let lostItem = {

        itemId: Date.now(),

        itemName: itemName,
        category: category,
        description: description,
        lostDate: lostDate,
        location: location,
        contact: contact,

        imageName: itemImage ? itemImage.name : "",

        status: "Lost"

    };

    // Get existing lost items

    let lostItems = JSON.parse(
        localStorage.getItem("lostItems")
    ) || [];

    // Add new item

    lostItems.push(lostItem);

    // Store in localStorage

    localStorage.setItem(
        "lostItems",
        JSON.stringify(lostItems)
    );

    // Display success message

    document.getElementById("message").innerText =
        "Lost item reported successfully!";

    // Reset form

    form.reset();

});
