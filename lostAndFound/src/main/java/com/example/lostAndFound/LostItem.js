
// Get HTML elements
const form = document.getElementById("lostItemForm");

const category = document.getElementById("category");
const itemName = document.getElementById("itemName");
const dateFound = document.getElementById("dateFound");
const locationInput = document.getElementById("location");
const description = document.getElementById("description");

const itemImage = document.getElementById("itemImage");
const imagePreview = document.getElementById("imagePreview");

const cancelBtn = document.getElementById("cancelBtn");


// Image Upload and Preview
itemImage.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        const allowedTypes = [
            "image/jpeg",
            "image/png"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please upload JPG, JPEG or PNG image only.");
            this.value = "";
            imagePreview.style.display = "none";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {
            imagePreview.src = event.target.result;
            imagePreview.style.display = "block";
        };

        reader.readAsDataURL(file);
    }
});


// Submit Button
form.addEventListener("submit", function (event) {

    event.preventDefault();

    const foundItem = {
        category: category.value,
        itemName: itemName.value.trim(),
        dateFound: dateFound.value,
        location: locationInput.value.trim(),
        description: description.value.trim(),
        image: itemImage.files[0] || null
    };

    console.log("Found Item Details:", foundItem);

    alert("Found item reported successfully!");

    form.reset();

    imagePreview.src = "";
    imagePreview.style.display = "none";
});


// Cancel Button
cancelBtn.addEventListener("click", function () {

    const confirmCancel = confirm(
        "Are you sure you want to cancel?"
    );

    if (confirmCancel) {
        form.reset();

        imagePreview.src = "";
        imagePreview.style.display = "none";
    }
});


// Prevent selecting future dates
dateFound.max = new Date().toISOString().split("T")[0];
