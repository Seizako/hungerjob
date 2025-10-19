const mainContainer = document.querySelector("main");
const API_URL = "http://localhost:3000/api/advertisements/";

document.addEventListener("DOMContentLoaded", async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  if (!user || user.role !== "professional") {
    mainContainer.innerHTML = `
      <div class="text-center mt-20">
        <p class="text-gray-700 mb-4">You must be logged in as a professional to access this page.</p>
        <a href="/client/page/auth/login.html" class="text-[#003a9b] underline font-semibold">Go to login</a>
      </div>`;
    return;
  }

  await getCompanyAdvertisements(user.company_id, token);
});

// ===========================================================
// 📦 Fetch toutes les offres de la compagnie
// ===========================================================
async function getCompanyAdvertisements(companyId, token) {
  try {
    const res = await fetch(`${API_URL}getAdvertisementsByCompany/${companyId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Server response error");
    const data = await res.json();
    console.log("Company ads:", data);

    mainContainer.innerHTML = `
      <h2 class="text-3xl font-semibold text-[#003a9b] text-center mt-6 mb-10">My Company Offers</h2>
      <div id="offers" class="flex flex-col gap-6 w-11/12 sm:w-4/5 mx-auto"></div>
      <div class="flex justify-center mt-10">
        <button id="create-offer" class="bg-[#E4144F] hover:bg-[#c30f43] text-white px-6 py-3 rounded-full shadow-md text-sm font-semibold transition-all duration-200">
          + Create New Offer
        </button>
      </div>
    `;

    const container = document.getElementById("offers");

    if (data.length === 0) {
      container.innerHTML = `
        <div class="text-center text-gray-500 mt-10">
          <p>No offers created yet for your company.</p>
        </div>`;
      return;
    }

    data.forEach(ad => container.insertAdjacentHTML("beforeend", createAdCard(ad)));

    // Boutons d'action
    document.querySelectorAll(".btn-view").forEach(btn =>
      btn.addEventListener("click", () => viewOffer(btn.dataset.id, token))
    );
    document.querySelectorAll(".btn-edit").forEach(btn =>
      btn.addEventListener("click", () => editOffer(btn.dataset.id))
    );
    document.querySelectorAll(".btn-delete").forEach(btn =>
      btn.addEventListener("click", () => deleteOffer(btn.dataset.id, token))
    );

    document.getElementById("create-offer").addEventListener("click", () => {
      window.location.href = "/client/page/offers/createOffer.html";
    });
  } catch (err) {
    console.error("Error loading company ads:", err);
    mainContainer.innerHTML = `
      <div class="text-center mt-20 text-red-600">
        <p>Error loading your company's offers.</p>
      </div>`;
  }
}

// ===========================================================
// 🧱 Template carte d’offre (même design que le front public)
// ===========================================================
function createAdCard(ad) {
  return `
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
            <button class="btn-view w-28 bg-[#E4144F] hover:bg-[#c30f43] text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold transition-all duration-200" data-id="${ad.data_index}">
              View
            </button>
            <button class="btn-edit w-20 bg-[#003a9b] hover:bg-[#002b75] text-white px-4 py-2 rounded-full text-sm shadow-md transition-all duration-200" data-id="${ad.data_index}">
              Edit
            </button>
            <button class="btn-delete w-20 bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-full text-sm shadow-md transition-all duration-200" data-id="${ad.data_index}">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}


async function viewOffer(adId, token) {
  try {
    const res = await fetch(`${API_URL}getAdvertisementById?data_index=${adId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Server error");

    const ad = await res.json();
    displayAd(ad);
  } catch (err) {
    console.error(err);
    alert("Error loading offer details.");
  }
}

function editOffer(adId) {
  window.location.href = `/client/page/offers/editOffer.html?id=${adId}`;
}

// ===========================================================
// ❌ Delete offer
// ===========================================================
async function deleteOffer(adId, token) {
  if (!confirm("Are you sure you want to delete this offer?")) return;

  try {
    const res = await fetch(`${API_URL}deleteAdvertisement/${adId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Server error");
    alert("Offer deleted successfully!");
    location.reload();
  } catch (err) {
    console.error(err);
    alert("Error while deleting offer.");
  }
}

// ===========================================================
// 📅 Format utils (copiés du front public pour cohérence)
// ===========================================================
function formatDate(dateStr) {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  return date.toLocaleDateString("fr-FR");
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

function getContractDuration(start, end) {
  if (!start || !end) return "-";
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diff = (endDate - startDate) / (1000 * 60 * 60 * 24 * 30);
  return `${Math.round(diff)} month(s)`;
}

function displayAd(ad) {
  mainContainer.innerHTML = `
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
          <h5 class="font-semibold text-[#003a9b] mb-1">Contract type:</h5>
          <p>${ad.contract_type || "—"}</p>
        </div>
        <p class="text-gray-800 mb-4">${ad.description || "No description provided."}</p>
        <div class="mb-4">
          <h4 class="font-semibold text-[#E4144F] mb-2">Skills required:</h4>
          <ul class="list-disc ml-6 text-gray-700">
            ${ad.skill_required
              .split(",")
              .map(skill => `<li>${skill.trim()}</li>`)
              .join("")}
          </ul>
        </div>
        <div class="flex justify-end gap-3 mt-6">
          <button class="btn-return w-28 bg-[#003a9b] hover:bg-[#002b75] text-white px-6 py-2 rounded-full shadow-md text-sm font-semibold transition-all duration-200 cursor-pointer">
            ← Back
          </button>
        </div>
      </div>
    </div>
  `;

  document.querySelector(".btn-return").addEventListener("click", async () => {
    await getCompanyAdvertisements(JSON.parse(localStorage.getItem("user")).company_id, localStorage.getItem("token"));
  });
}
