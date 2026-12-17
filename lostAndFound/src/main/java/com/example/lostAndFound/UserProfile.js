
let uploadedBase64Image = "";

document.addEventListener("DOMContentLoaded", () => {
    loadSavedUserProfile();

    const picInput = document.getElementById("profilePicture");
    if (picInput) {
        picInput.addEventListener("change", previewProfilePic);
    }

    const form = document.getElementById("userProfileForm");
    if (form) {
        form.addEventListener("submit", submitUserProfile);
    }
});

function loadSavedUserProfile() {
    const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
    if (!savedProfile) return;

    if (savedProfile.userId) document.getElementById("userId").value = savedProfile.userId;
    if (savedProfile.organizationId) document.getElementById("organizationId").value = savedProfile.organizationId;
    if (savedProfile.fullName) document.getElementById("fullName").value = savedProfile.fullName;
    if (savedProfile.email) document.getElementById("email").value = savedProfile.email;
    if (savedProfile.membershipId) document.getElementById("membershipId").value = savedProfile.membershipId;
    if (savedProfile.role) document.getElementById("role").value = savedProfile.role;
    if (savedProfile.mobile) document.getElementById("mobile").value = savedProfile.mobile;
    if (savedProfile.createdAt) document.getElementById("createdAt").value = savedProfile.createdAt;

    if (savedProfile.profilePicture) {
        uploadedBase64Image = savedProfile.profilePicture;
        document.getElementById("previewImg").src = savedProfile.profilePicture;
        document.getElementById("picturePreview").style.display = "block";
    }
}

function previewProfilePic(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        uploadedBase64Image = e.target.result;
        document.getElementById("previewImg").src = uploadedBase64Image;
        document.getElementById("picturePreview").style.display = "block";
    };
    reader.readAsDataURL(file);
}

async function submitUserProfile(event) {
    event.preventDefault();

    const userPayload = {
        userId: document.getElementById("userId").value.trim(),
        organizationId: document.getElementById("organizationId").value.trim(),
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        membershipId: document.getElementById("membershipId").value.trim(),
        role: document.getElementById("role").value,
        mobile: document.getElementById("mobile").value.trim(),
        profilePicture: uploadedBase64Image,
        createdAt: document.getElementById("createdAt").value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/users/update/${userPayload.userId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userPayload)
        });

        if (!response.ok) {
            throw new Error("Backend update failed, saving locally.");
        }
    } catch (error) {
        console.warn(error.message);
    }

    // Save in localStorage so data persists across pages
    localStorage.setItem("laf_user_profile", JSON.stringify(userPayload));
    alert("User profile saved for: " + userPayload.fullName);
    window.location.href = "UserHomePage.html";
}