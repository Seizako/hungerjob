const url = "http://localhost:3000/api/advertisements/";
const mainContainer = document.querySelector("main");
let appliedAds = new Set();

async function fetchUserApplications() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.id) return;

    try {
        const response = await fetch("http://localhost:3000/api/information/getAllInformation");
        if (!response.ok) throw new Error("Server error");

        const data = await response.json();
        const myApps = data.filter(app => app.people_id === user.id);
        appliedAds = new Set(myApps.map(app => app.advertissements_id));
        console.log("Applications loaded:", appliedAds);
    } catch (err) {
        console.error("Error fetching user applications:", err);
    }
}
export async function getAllAdvertisements(getAdvertisementById) {
    try {
        await fetchUserApplications();
        const response = await fetch(url + "getAllAdvertisements");
        if (!response.ok) throw new Error("Server response error");

        const data = await response.json();
        mainContainer.innerHTML = "";

        if (!data || data.length === 0) {
            mainContainer.innerHTML = `
                <div class="text-center text-gray-500 mt-10">
                    <p>No ads found at this time.</p>
                </div>`;
            return;
        }

        data.forEach((ad) => displayAllAds(ad));

        if (getAdvertisementById) {
            getAdvertisementById();
        }

        document.querySelectorAll(".btn-apply").forEach((btn) => {
            btn.addEventListener("click", () => {
                const adId = btn.getAttribute("data-ad-id");
                openApplyForm(adId);
            });
        });
    } catch (err) {
        console.error("Error:", err);
        displayError();
    }
}

export async function getAdvertisementById() {
        if (appliedAds.size === 0) await fetchUserApplications();

    const buttons = document.querySelectorAll(".btn-learn-more");
    buttons.forEach((button) => {
        button.addEventListener("click", async () => {
            try {
                await fetchUserApplications();

                const response = await fetch(
                    url + "getAdvertisementById?data_index=" + button.getAttribute("data-index")
                );
                if (!response.ok) throw new Error("Server response error");

                const data = await response.json();
                if (!data || data.length === 0) {
                    mainContainer.innerHTML = `
                        <div class="text-center text-gray-500 mt-10">
                            <p>No ad found.</p>
                        </div>`;
                    return;
                }

                mainContainer.innerHTML = "";
                displayAd(data);
            } catch (error) {
                console.error("Error:", error);
                mainContainer.innerHTML = displayError();
                setTimeout(() => {
                    mainContainer.innerHTML = "";
                    getAllAdvertisements(getAdvertisementById);
                }, 5000);
            }
        });
    });
}

function displayError() {
    return `
        <div class="text-center text-red-500 mt-10">
            <p>An error occurred while loading the advertisements.</p>
        </div>`;
}

function displayAllAds(ad) {
    const template = `
        <div class="border-4 border-[#003a9b] rounded-xl shadow-lg w-11/12 sm:w-4/5 mx-auto my-6 p-1 bg-[#003a9b] hover:scale-[1.01] transition-transform duration-200">
            <div class="bg-[#E4144F] text-white rounded-t-lg flex justify-between items-center p-4">
                <h3 class="text-lg sm:text-xl font-semibold truncate">${ad.title}</h3>
                <div class="text-right text-sm">
                    <p>From ${formatDate(ad.start_date)} to ${formatDate(ad.end_date)}</p>
                    <span class="${ad.status === "OUVERT" ? "text-green-200" : "text-gray-300"} font-semibold">
                        ${ad.status === "OUVERT" ? "Available" : "Closed"}
                    </span>
                </div>
            </div>
            <div class="bg-white text-black p-5 rounded-b-lg">
                <div class="flex justify-between text-sm text-gray-700 mb-2">
                    <p>${ad.company_address || "Address not provided"}</p>
                    <p><em>${formatSince(ad.create_date)}</em></p>
                    <p>${getContractDuration(ad.start_date, ad.end_date)}</p>
                </div>
                <div class="mb-3">
                    <h4 class="text-[#E4144F] font-semibold mb-1">${ad.company_name || "Unknown company"}</h4>
                    <p class="text-gray-700 text-sm line-clamp-3">${ad.description || "No description provided."}</p>
                </div>
                <hr class="border-[#E4144F] my-3">
                <div class="flex justify-between items-center mt-3">
                    <p class="text-[#003a9b] text-sm font-medium">${ad.contract_type || "—"} • ${getContractDuration(ad.start_date, ad.end_date)}</p>
                    <div class="flex gap-3">
                        <button 
                            class="btn-learn-more w-28 text-center bg-[#E4144F] hover:bg-[#c30f43] text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold transition-all duration-200" 
                            data-index="${ad.data_index}">
                            Learn more
                        </button>
                        ${
                            appliedAds.has(ad.data_index)
                                ? `<button disabled class="w-28 text-center bg-gray-300 text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold cursor-not-allowed">
                                    Applied
                                </button>`
                                : `<button class="btn-apply w-28 text-center bg-[#003a9b] hover:bg-[#002b75] text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold transition-all duration-200"
                                    data-ad-id="${ad.data_index}">
                                    Apply
                                </button>`
                        }
                    </div>
                </div>
                <div class="flex justify-end gap-3 text-gray-500 text-xs mt-3">
                    <span>${ad.contract_number || 0} position${ad.contract_number > 1 ? "s" : ""}</span>
                    <span>${ad.candidate_number || 0} application${ad.candidate_number > 1 ? "s" : ""}</span>
                </div>
            </div>
        </div>
    `;
    mainContainer.insertAdjacentHTML("beforeend", template);
}

export function displayAd(ad) {
    const template = `
        <div class="border-4 border-[#003a9b] rounded-xl shadow-lg w-11/12 sm:w-4/5 mx-auto my-8 p-1 bg-[#003a9b]">
            <div class="bg-[#E4144F] text-white rounded-t-lg flex justify-between items-center p-4">
                <h3 class="text-xl sm:text-2xl font-semibold">${ad.title}</h3>
                <div class="text-right">
                    <p class="text-sm">From ${formatDate(ad.start_date)} to ${formatDate(ad.end_date)}</p>
                    <span class="font-semibold ${ad.status === "OUVERT" ? "text-green-200" : "text-gray-200"}">
                        ${ad.status === "OUVERT" ? "Available" : "Closed"}
                    </span>
                </div>
            </div>
            <div class="bg-white text-black p-6 rounded-b-lg">
                <div class="flex justify-between text-sm text-gray-700 mb-2">
                    <p>${ad.company_address || "Address not provided"}</p>
                    <p><em>${formatSince(ad.create_date)}</em></p>
                    <p>${getContractDuration(ad.start_date, ad.end_date)}</p>
                </div>
                <div class="mb-4">
                    <h5 class="font-semibold text-[#003a9b] mb-1">About the job offer:</h5>
                    <p>${ad.contract_type || "—"}</p>
                </div>
                <div class="mb-4">
                    <h4 class="text-xl font-semibold text-[#E4144F]">${ad.company_name || "Unknown company"} :</h4>
                    <p class="italic">${ad.company_description || "No company description provided."}</p>
                    <p class="mt-1 text-sm text-gray-700"><strong>Based at:</strong> ${ad.company_address || "-"}</p>
                    <hr class="border-[#E4144F] my-3">
                    <dl class="text-sm">
                        <dt class="font-semibold text-[#003a9b]">Activity sector :</dt>
                        <dd>${ad.company_sector || "-"}</dd>
                        <dt class="font-semibold text-[#003a9b] mt-2">Our website :</dt>
                        <dd>
                            ${
                                ad.company_website
                                    ? `<a href="${ad.company_website.startsWith("http") ? ad.company_website : `https://${ad.company_website}`}" target="_blank" class="text-[#E4144F] underline">${ad.company_website}</a>`
                                    : `<span class="text-gray-400">No website</span>`
                            }
                        </dd>
                        <dt class="font-semibold text-[#003a9b] mt-2">Salary :</dt>
                        <dd>${ad.salary ? `${ad.salary} €` : "Not specified"}</dd>
                    </dl>
                </div>
                <p class="text-gray-800 mb-4">${ad.description || "No description provided."}</p>
                <div class="mb-4">
                    <h4 class="font-semibold text-[#E4144F] mb-2">The skills required :</h4>
                    <ul class="list-disc ml-6 text-gray-700">
                        ${ad.skill_required
                            .split(",")
                            .map((skill) => `<li>${skill.trim()}</li>`)
                            .join("")}
                    </ul>
                </div>
                <div class="flex justify-end gap-3 mt-6">
                   ${
                        appliedAds.has(ad.data_index)
                            ? `<button disabled class="w-28 text-center bg-gray-300 text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold cursor-not-allowed">
                                Already applied
                               </button>`
                            : `<button 
                                class="btn-apply w-28 text-center bg-[#E4144F] hover:bg-[#c30f43] text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold transition-all duration-200"
                                data-ad-id="${ad.data_index}">
                                Apply
                               </button>`
                    }
                    <button 
                        class="btn-return w-28 text-center bg-[#003a9b] hover:bg-[#002b75] text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold transition-all duration-200 cursor-pointer">
                        ← Go back
                    </button>
                </div>
            </div>
        </div>
    `;

    mainContainer.innerHTML = template;

    const buttonReturn = document.querySelector(".btn-return");
    buttonReturn.addEventListener("click", async () => {
        mainContainer.innerHTML = "";
        await getAllAdvertisements(getAdvertisementById);
    });

    const buttonApply = document.querySelector(".btn-apply");
    if (buttonApply) {
        buttonApply.addEventListener("click", () => {
            const adId = buttonApply.getAttribute("data-ad-id");
            openApplyForm(adId);
        });
    }
}

function openApplyForm(adId) {
    const user = JSON.parse(localStorage.getItem("user")) || null;
    const isConnected = !!user && !!localStorage.getItem("token");

    const modal = document.createElement("div");
    modal.className = "fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50";

    const createInput = (id, type, label, value) => {
        const isEditable = !isConnected || !value;
        const disabled = isEditable ? "" : "disabled";
        const bg = isEditable ? "bg-white" : "bg-gray-100";
        return `
            <div>
                <label class="text-sm font-medium">${label}</label>
                <input 
                    type="${type}" 
                    id="${id}" 
                    value="${value || ""}" 
                    ${disabled}
                    class="w-full p-2 border rounded-lg mt-1 ${bg}">
            </div>
        `;
    };

    const createTextarea = (id, label, value, rows = 3, placeholder = "") => {
        const isEditable = !isConnected || !value;
        const disabled = isEditable ? "" : "disabled";
        const bg = isEditable ? "bg-white" : "bg-gray-100";
        return `
            <div>
                <label class="text-sm font-medium">${label}</label>
                <textarea 
                    id="${id}" 
                    rows="${rows}" 
                    ${disabled}
                    class="w-full p-2 border rounded-lg mt-1 ${bg}"
                    placeholder="${placeholder}">${value || ""}</textarea>
            </div>
        `;
    };

    const fileSection = `
        <div class="flex flex-col gap-3 border-t border-gray-300 pt-3">
            <div>
                <p class="text-gray-600 text-sm mb-1">Resume (CV):</p>
                ${
                    isConnected && user?.hasResume
                        ? `<span class="text-green-600 font-semibold">✅ File uploaded</span>`
                        : `
                            <span class="text-gray-400 italic">${isConnected ? "No file uploaded" : "Please upload your CV"}</span>
                            <input type="file" id="resume" accept="application/pdf"
                                class="block w-full mt-2 p-2 border rounded-lg">
                        `
                }
            </div>
            <div>
                <p class="text-gray-600 text-sm mb-1">Cover Letter:</p>
                ${
                    isConnected && user?.hasCoverLetter
                        ? `<span class="text-green-600 font-semibold">✅ File uploaded</span>`
                        : `
                            <span class="text-gray-400 italic">${isConnected ? "No file uploaded" : "Please upload your cover letter"}</span>
                            <input type="file" id="cover_letter" accept="application/pdf"
                                class="block w-full mt-2 p-2 border rounded-lg">
                        `
                }
            </div>
        </div>
    `;

    modal.innerHTML = `
        <div class="bg-white rounded-xl shadow-xl w-11/12 sm:w-2/4 lg:w-1/3 p-6 relative max-h-[90vh] overflow-y-auto">
            <h3 class="text-2xl font-semibold text-[#003a9b] mb-4 text-center">Apply for this offer</h3>
            <form id="apply-form" class="flex flex-col gap-4">
                <input type="hidden" id="adId" value="${adId}">
                <div class="grid grid-cols-2 gap-3">
                    ${createInput("firstname", "text", "Firstname", user?.firstName)}
                    ${createInput("lastname", "text", "Lastname", user?.lastName)}
                </div>
                <div class="grid grid-cols-2 gap-3">
                    ${createInput("email", "email", "Email", user?.email)}
                    ${createInput("phone", "tel", "Phone", user?.phone)}
                </div>
                <div class="grid grid-cols-2 gap-3">
                    ${createInput("sex", "text", "Sex", user?.sex)}
                    ${createInput(
                        "birthdate",
                        "date",
                        "Birthdate",
                        user?.birthdate ? new Date(user.birthdate).toISOString().split("T")[0] : ""
                    )}
                </div>
                <div class="grid grid-cols-1 gap-3">
                    ${createInput("address", "text", "Address", user?.address)}
                </div>
                ${fileSection}
                ${createTextarea("intro", "Short Introduction", user?.intro, 2, "Briefly introduce yourself...")}
                ${createTextarea("description", "Description", user?.description, 3, "Describe your experience or expectations...")}
                <div>
                    <label class="text-sm font-medium">Motivation message</label>
                    <textarea id="motivation" rows="4" class="w-full p-2 border rounded-lg mt-1" 
                        placeholder="Write a short motivation..." required></textarea>
                </div>
                <div class="flex justify-center gap-4 mt-3">
                    <button type="submit" 
                        class="bg-[#E4144F] text-white px-6 py-2 rounded-full hover:bg-[#c30f43]">Send</button>
                    <button type="button" id="close-modal" 
                        class="bg-gray-200 px-6 py-2 rounded-full hover:bg-gray-300">Cancel</button>
                </div>
            </form>
        </div>
    `;

    document.body.appendChild(modal);
    document.getElementById("close-modal").addEventListener("click", () => modal.remove());

    document.getElementById("apply-form").addEventListener("submit", async (e) => {
        e.preventDefault();

        const formUser = {
            firstName: document.getElementById("firstname").value.trim(),
            lastName: document.getElementById("lastname").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            sex: document.getElementById("sex").value.trim(),
            birthdate: document.getElementById("birthdate").value.trim(),
            address: document.getElementById("address").value.trim(),
            intro: document.getElementById("intro").value.trim(),
            description: document.getElementById("description").value.trim(),
        };

        const motivation = document.getElementById("motivation").value.trim();

        const formData = new FormData();
        formData.append("advertissements_id", adId);
        formData.append("motivation_text", motivation);
        formData.append("candidate_date", new Date().toISOString().split("T")[0]);
        formData.append("is_accepted", 0);
        formData.append("status", "Pending");

        if (isConnected && user?.id) {
            formData.append("people_id", user.id);
        } else {
            for (const [key, value] of Object.entries(formUser)) {
                formData.append(key, value);
            }
        }

        const resumeFile = document.getElementById("resume")?.files[0];
        const coverFile = document.getElementById("cover_letter")?.files[0];
        if (resumeFile) formData.append("resume", resumeFile);
        if (coverFile) formData.append("cover_letter", coverFile);

        try {
            console.log("adId envoyé :", adId);

            const response = await fetch("http://localhost:3000/api/information/createInformation", {
                method: "POST",
                headers: isConnected
                    ? { Authorization: `Bearer ${localStorage.getItem("token")}` }
                    : {},
                body: formData,
            });

            const result = await response.json();
            if (!response.ok) throw new Error(result.error || "Server error");
            appliedAds.add(parseInt(adId));
            const applyBtn = document.querySelector(`[data-ad-id="${adId}"]`);
            if (applyBtn) {
                applyBtn.textContent = "Applied";
                applyBtn.disabled = true;
                applyBtn.classList.remove("bg-[#003a9b]", "hover:bg-[#002b75]");
                applyBtn.classList.add("bg-gray-300", "cursor-not-allowed");
            }
            alert("Application sent successfully!");
            modal.remove();
        } catch (err) {
            console.error(err);
            alert("Error while sending application.");
        }
    });
}

function formatDate(dateStr) {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleDateString("fr-FR");
}

function getContractDuration(start, end) {
    if (!start || !end) return "-";
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diff = (endDate - startDate) / (1000 * 60 * 60 * 24 * 30);
    return `${Math.round(diff)} month(s)`;
}

function formatSince(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Created today";
    if (diffDays === 1) return "Created 1 day ago";
    return `Created ${diffDays} days ago`;
}
