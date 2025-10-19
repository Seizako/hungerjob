const mainContainer = document.querySelector("main");

document.addEventListener("DOMContentLoaded", async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  if (!user || !token) {
    mainContainer.innerHTML = `
      <div class="text-center mt-20">
        <p class="text-gray-700 mb-4">You need to be logged in to access your dashboard.</p>
        <a href="/client/page/auth/login.html" class="text-[#003a9b] underline font-semibold">Go to login</a>
      </div>
    `;
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/information/getAllInformation", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Server error");
    const data = await res.json();

    const myApps = data.filter(app => app.people_id === user.id);

    if (myApps.length === 0) {
      mainContainer.innerHTML = `
        <div class="flex flex-col items-center justify-center mt-24 text-center">
          <h2 class="text-3xl font-semibold text-[#003a9b] mb-3">You haven't applied to any offers yet</h2>
          <p class="text-gray-600 max-w-md mb-6">
            Start exploring open positions and apply directly from our offers page to find your next opportunity.
          </p>
          <button id="go-browse" 
            class="bg-[#E4144F] hover:bg-[#c30f43] text-white px-8 py-3 rounded-full font-semibold shadow-md transition duration-200 cursor-pointer">
            Browse available offers
          </button>
        </div>
      `;

      document.getElementById("go-browse").addEventListener("click", () => {
        window.location.href = "/client/";
      });
      return;
    }

    mainContainer.innerHTML = `
      <h2 class="text-3xl font-semibold text-[#003a9b] text-center mt-6 mb-10">My Applications</h2>
      <div id="applications" class="flex flex-col gap-6 w-11/12 sm:w-4/5 mx-auto"></div>
    `;

    const appContainer = document.getElementById("applications");
    myApps.forEach(app => appContainer.insertAdjacentHTML("beforeend", createCard(app)));

    document.querySelectorAll(".btn-view-offer").forEach(btn => {
      btn.addEventListener("click", async () => {
        const adId = btn.getAttribute("data-ad-id");
        const module = await import("/client/js/main.js");

        const res = await fetch(`http://localhost:3000/api/advertisements/getAdvertisementById?data_index=${adId}`);
        const ad = await res.json();
        await module.getAllAdvertisements();
        module.displayAd(ad);
      });
    });

    document.querySelectorAll(".btn-cancel").forEach(btn => {
      btn.addEventListener("click", async () => {
        const appId = btn.getAttribute("data-app-id");

        if (!confirm("Are you sure you want to cancel this application?")) return;

        try {
          const res = await fetch(`http://localhost:3000/api/information/deleteInformation/${appId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
          });

          if (!res.ok) throw new Error("Server error");

          btn.closest(".border-4").remove();

          alert("Your application has been canceled successfully.");
        } catch (err) {
          console.error(err);
          alert("Error while canceling your application.");
        }
      });
    });

  } catch (err) {
    console.error(err);
    mainContainer.innerHTML = `
      <div class="text-center mt-20 text-red-600">
        <p>Unable to load your dashboard.</p>
      </div>
    `;
  }
});

function createCard(app) {
  const date = new Date(app.candidate_date).toLocaleDateString("fr-FR");
  const statusColor =
    app.status === "Pending"
      ? "bg-yellow-100 text-yellow-700"
      : app.status === "Accepted"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";

  return `
    <div class="border-4 border-[#003a9b] rounded-xl shadow-lg bg-white p-5 hover:scale-[1.01] transition-transform duration-200">
      <div class="flex justify-between items-center mb-3">
        <h3 class="text-xl font-semibold text-[#E4144F]">${app.advertisement_title}</h3>
        <span class="text-sm px-3 py-1 rounded-full ${statusColor} font-medium">${app.status}</span>
      </div>
      <p class="text-gray-700 mb-2"><strong>Company:</strong> ${app.company_name || "Unknown"}</p>
      <p class="text-gray-700 mb-2"><strong>Motivation:</strong> ${app.motivation_text || "—"}</p>
      <p class="text-sm text-gray-500 mb-4"><em>Applied on ${date}</em></p>
      <div class="flex justify-end gap-3">
        <button data-ad-id="${app.advertissements_id}" 
          class="btn-view-offer bg-[#003a9b] hover:bg-[#002b75] text-white px-4 py-2 rounded-full text-sm shadow-md cursor-pointer">
          View offer
        </button>
        <button data-app-id="${app.data_index}" 
          class="btn-cancel bg-[#E4144F] hover:bg-[#c30f43] text-white px-4 py-2 rounded-full text-sm shadow-md cursor-pointer">
          Cancel
        </button>
      </div>
    </div>
  `;
}
