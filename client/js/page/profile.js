const mainContainer = document.querySelector("main");

export async function getProfile() {
    const storedUser = JSON.parse(localStorage.getItem("user")) || {
        firstName: "Vincent",
        lastName: "Naulleau",
        email: "vincent.naulleau@example.com",
        phone: "06 12 34 56 78",
        address: "Paris, France",
        intro: "Web Developer Apprentice",
        description: "Currently working at Sidetrade while studying at Epitech.",
        hasResume: false,
        hasCoverLetter: false,
    };

    let user = { ...storedUser };

    const form = `
        <div class="bg-[#003a9b] border border-[#E4144F] rounded-xl shadow-md hover:shadow-lg transition-all duration-300 w-11/12 sm:w-4/5 lg:w-2/5 mx-auto my-6 sm:my-10 p-3 sm:p-6">
            <div class="bg-[#E4144F] text-white rounded-t-xl">
                <div class="flex justify-center p-4">
                    <h4 class="text-2xl sm:text-3xl font-semibold">My Profile</h4>
                </div>
                <div class="bg-white text-black p-6 sm:p-8 rounded-b-xl">
                    <form id="profile-form" class="flex flex-col items-center gap-6 w-full">
                        ${["firstName", "lastName", "email", "phone", "address", "intro"].map(field => `
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="${field}" class="text-sm sm:text-base font-medium mb-1 capitalize">${field.replace("_", " ")} :</label>
                                <input 
                                    type="${field === "email" ? "email" : "text"}" 
                                    id="${field}" 
                                    value="${user[field] || ""}" 
                                    disabled
                                    class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]"
                                >
                            </div>
                        `).join("")}
                        <div id="password-section" class="hidden flex flex-col w-full sm:w-3/4">
                            <label for="newPassword" class="text-sm sm:text-base font-medium mb-1">New Password :</label>
                            <input 
                                type="password"
                                id="newPassword"
                                placeholder="Enter new password"
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="description" class="text-sm sm:text-base font-medium mb-1">Description :</label>
                            <textarea 
                                id="description" 
                                rows="4" 
                                disabled
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]"
                            >${user.description || ""}</textarea>
                        </div>
                        <hr class="border-[#E4144F] opacity-70 my-2 w-3/4">
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label class="text-sm sm:text-base font-semibold mb-2 text-[#003a9b]">My Documents</label>
                            <div class="flex flex-col gap-3">
                                <div>
                                    <p class="text-gray-600 text-sm">Resume (CV):</p>
                                    ${
                                        user.hasResume
                                            ? `<span class="text-green-600 font-semibold">✅ File uploaded</span>`
                                            : `<span class="text-gray-400 italic">No file uploaded</span>`
                                    }
                                    <input type="file" id="resume" accept="application/pdf" disabled
                                        class="hidden p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]">
                                </div>
                                <div>
                                    <p class="text-gray-600 text-sm">Cover Letter:</p>
                                    ${
                                        user.hasCoverLetter
                                            ? `<span class="text-green-600 font-semibold">✅ File uploaded</span>`
                                            : `<span class="text-gray-400 italic">No file uploaded</span>`
                                    }
                                    <input type="file" id="cover_letter" accept="application/pdf" disabled
                                        class="hidden p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]">
                                </div>
                            </div>
                        </div>
                        <div class="flex justify-center gap-4 w-3/4 mt-4">
                            <button 
                                type="button" 
                                id="edit-btn"
                                class="w-1/3 px-6 py-2 text-white bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200 cursor-pointer">
                                Edit
                            </button>
                            <button 
                                type="submit" 
                                id="save-btn"
                                class="w-1/3 px-6 py-2 text-white bg-[#E4144F] hover:bg-[#c30f43] rounded-full shadow-md transition-all duration-200 hidden cursor-pointer">
                                Save
                            </button>
                            <button 
                                type="button" 
                                id="cancel-btn"
                                class="w-1/3 px-6 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-full shadow-md transition-all duration-200 hidden cursor-pointer">
                                Cancel
                            </button>
                        </div>

                        <hr class="border-[#E4144F] opacity-70 my-4 w-3/4">

                        <div class="flex flex-col items-center text-center gap-2 w-3/4">
                            <p class="text-sm text-gray-500">
                                <span class="font-semibold text-red-600">⚠️ Warning:</span> Deleting your account will <strong>permanently remove all your data</strong>, 
                                including your applications and uploaded documents.
                            </p>
                            <button 
                                type="button"
                                id="delete-account"
                                class="mt-2 px-6 py-2 text-white bg-red-600 hover:bg-red-700 rounded-full shadow-md transition-all duration-200 cursor-pointer">
                                Delete Account
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    mainContainer.innerHTML = form;

    const formEl = document.getElementById("profile-form");
    const editBtn = document.getElementById("edit-btn");
    const saveBtn = document.getElementById("save-btn");
    const cancelBtn = document.getElementById("cancel-btn");
    const deleteBtn = document.getElementById("delete-account");
    const passwordSection = document.getElementById("password-section");
    const inputs = formEl.querySelectorAll("input:not([type=file]), textarea");
    const fileInputs = formEl.querySelectorAll("input[type=file]");

    editBtn.addEventListener("click", () => {
        inputs.forEach((el) => el.removeAttribute("disabled"));
        fileInputs.forEach((el) => {
            el.removeAttribute("disabled");
            el.classList.remove("hidden");
        });
        passwordSection.classList.remove("hidden");
        editBtn.classList.add("hidden");
        saveBtn.classList.remove("hidden");
        cancelBtn.classList.remove("hidden");
    });

    formEl.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("firstName", document.getElementById("firstName").value.trim());
        formData.append("lastName", document.getElementById("lastName").value.trim());
        formData.append("email", document.getElementById("email").value.trim());
        formData.append("phone", document.getElementById("phone").value.trim());
        formData.append("address", document.getElementById("address").value.trim());
        formData.append("intro", document.getElementById("intro").value.trim());
        formData.append("description", document.getElementById("description").value.trim());

        const newPassword = document.getElementById("newPassword").value.trim();
        if (newPassword) formData.append("password", newPassword);

        const resumeInput = document.getElementById("resume");
        const coverLetterInput = document.getElementById("cover_letter");

        if (resumeInput.files.length > 0) formData.append("resume", resumeInput.files[0]);
        if (coverLetterInput.files.length > 0) formData.append("cover_letter", coverLetterInput.files[0]);

        try {
            const token = localStorage.getItem("token");
            const userId = JSON.parse(localStorage.getItem("user")).id;

            const response = await fetch(`http://localhost:3000/api/people/${userId}`, {
                method: "PUT",
                headers: { Authorization: `Bearer ${token}` },
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                alert(result.error || "Error updating profile");
                return;
            }

            const updatedUser = {
                ...user,
                firstName: document.getElementById("firstName").value.trim(),
                lastName: document.getElementById("lastName").value.trim(),
                email: document.getElementById("email").value.trim(),
                phone: document.getElementById("phone").value.trim(),
                address: document.getElementById("address").value.trim(),
                intro: document.getElementById("intro").value.trim(),
                description: document.getElementById("description").value.trim(),
            };
            if (resumeInput.files.length > 0) updatedUser.hasResume = true;
            if (coverLetterInput.files.length > 0) updatedUser.hasCoverLetter = true;

            localStorage.setItem("user", JSON.stringify(updatedUser));

            alert("Profile updated successfully!");
            window.location.reload();

        } catch (err) {
            console.error("Update error:", err);
            alert("Server or network error.");
        }
    });

    cancelBtn.addEventListener("click", () => {
        inputs.forEach((el) => {
            el.value = user[el.id] || "";
            el.setAttribute("disabled", true);
        });
        fileInputs.forEach((el) => {
            el.classList.add("hidden");
            el.value = "";
            el.setAttribute("disabled", true);
        });
        passwordSection.classList.add("hidden");
        document.getElementById("newPassword").value = "";
        saveBtn.classList.add("hidden");
        cancelBtn.classList.add("hidden");
        editBtn.classList.remove("hidden");
    });

    deleteBtn.addEventListener("click", async () => {
        const confirmDelete = confirm("⚠️ This action is irreversible.\nAll your data, including applications and uploaded documents, will be permanently deleted.\n\nDo you really want to continue?");
        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");
            const userId = JSON.parse(localStorage.getItem("user")).id;

            const response = await fetch(`http://localhost:3000/api/people/${userId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            const result = await response.json();

            if (!response.ok) {
                alert(result.error || "Error deleting account");
                return;
            }

            alert("Your account and all associated data have been deleted successfully.");

            localStorage.clear();

            window.location.href = "/client/page/auth/login.html";

        } catch (err) {
            console.error("Delete error:");
            alert("Server or network error.");
        }
    });
}

document.addEventListener("DOMContentLoaded", getProfile);
