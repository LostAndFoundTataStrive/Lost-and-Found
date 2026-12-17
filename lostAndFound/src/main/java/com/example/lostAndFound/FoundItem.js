
let foundItemBase64Image = "";

document.addEventListener("DOMContentLoaded", () => {
    const fileInput = document.getElementById("itemPicture");
    if (fileInput) {
        fileInput.addEventListener("change", previewPicture);
    }

    const form = document.getElementById("foundItemForm");
    if (form) {
        form.addEventListener("submit", submitFoundForm);
    }
});

function previewPicture(event) {
    const file = event.target.files[0];
    if (!file) return;

    const uploadLabel = document.getElementById("uploadLabel");
    if (uploadLabel) {
        uploadLabel.textContent = "Selected: " + file.name;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        foundItemBase64Image = e.target.result;
        document.getElementById("previewImg").src = foundItemBase64Image;
        document.getElementById("previewContainer").style.display = "block";
    };
    reader.readAsDataURL(file);
}

async function submitFoundForm(event) {
    event.preventDefault();

    const category = document.getElementById("category").value;
    const itemName = document.getElementById("itemName").value.trim();
    const foundDate = document.getElementById("foundDate").value;
    const location = document.getElementById("location").value.trim();
    const description = document.getElementById("description").value.trim();

    const foundReportPayload = {
        itemName: itemName,
        description: description,
        foundDate: foundDate,
        imageUrl: foundItemBase64Image,
        status: "Available"
    };

    let savedId = "#F-" + Math.floor(101 + Math.random() * 899);

    try {
        const response = await fetch(`${API_BASE_URL}/found/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(foundReportPayload)
        });

        if (response.ok) {
            const savedData = await response.json();
            if (savedData.foundReportId) {
                savedId = "#F-" + savedData.foundReportId;
            }
        }
    } catch (error) {
        console.warn("Backend not reachable, saving locally:", error);
    }

    // Save to localStorage so UserHomePage.html immediately displays it
    const existingReports = JSON.parse(localStorage.getItem("laf_user_reports") || "[]");
    existingReports.unshift({
        id: savedId,
        name: itemName,
        category: category,
        location: location,
        type: "Found",
        status: "Available",
        date: foundDate
    });
    localStorage.setItem("laf_user_reports", JSON.stringify(existingReports));

    alert("Found item submitted: " + itemName);
    window.location.href = "UserHomePage.html";
}