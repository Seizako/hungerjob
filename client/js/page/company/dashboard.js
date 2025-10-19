const mainContainer = document.querySelector("main");
const user = JSON.parse(localStorage.getItem("user"));
const token = localStorage.getItem("token");

if (!user || user.role !== "professional") {
  mainContainer.innerHTML = `
    <div class="text-center mt-20">
      <p class="text-gray-700 mb-4">You must be logged in as a professional to access this page.</p>
      <a href="/client/page/auth/login.html" class="text-[#003a9b] underline font-semibold">Go to login</a>
    </div>`;
  throw new Error("Unauthorized");
}

mainContainer.innerHTML = `
  <div class="w-full sm:w-4/5 lg:w-3/5 border-4 border-[#003a9b] bg-[#003a9b] rounded-xl shadow-lg p-1 mx-auto my-10">
    <div class="bg-[#E4144F] text-white text-center py-3 rounded-t-lg">
      <h2 class="text-2xl font-semibold">Create a New Job Offer</h2>
    </div>

    <div class="bg-white p-6 rounded-b-lg">
      <form id="offer-form" class="flex flex-col gap-4">

        <div>
          <label class="block text-sm font-medium text-gray-700">Title</label>
          <input id="title" type="text" required placeholder="e.g. Fullstack Developer"
            class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#003a9b]" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Description</label>
          <textarea id="description" rows="5" required placeholder="Describe the position..."
            class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#003a9b]"></textarea>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700">Start date</label>
            <input id="start_date" type="date" required class="w-full border rounded-lg p-2" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">End date</label>
            <input id="end_date" type="date" required class="w-full border rounded-lg p-2" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Contract type</label>
          <input id="contract_type" type="text" placeholder="Internship, CDI, CDD..." required
            class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#003a9b]" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Salary (€)</label>
          <input id="salary" type="number" placeholder="e.g. 2800" min="0"
            class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#003a9b]" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Skills required (comma-separated)</label>
          <input id="skill_required" type="text" placeholder="JavaScript, Node.js, React"
            class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#003a9b]" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Number of positions</label>
          <input id="contract_number" type="number" value="1" min="1"
            class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#003a9b]" />
        </div>

        <div class="flex justify-center gap-4 mt-6">
          <button type="submit"
            class="bg-[#E4144F] hover:bg-[#c30f43] text-white px-6 py-2 rounded-full shadow-md font-semibold transition-all">
            Create Offer
          </button>
          <button type="button" id="cancel-btn"
            class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-full shadow-md font-semibold transition-all">
            Cancel
          </button>
        </div>

      </form>
    </div>
  </div>
`;

const form = document.getElementById("offer-form");
const cancelBtn = document.getElementById("cancel-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    title: document.getElementById("title").value.trim(),
    description: document.getElementById("description").value.trim(),
    start_date: document.getElementById("start_date").value,
    end_date: document.getElementById("end_date").value,
    contract_type: document.getElementById("contract_type").value.trim(),
    salary: document.getElementById("salary").value.trim(),
    skill_required: document.getElementById("skill_required").value.trim(),
    contract_number: document.getElementById("contract_number").value.trim(),
    companie_id: user.company_id,
    status: "OUVERT",
  };

  try {
    const res = await fetch("http://localhost:3000/api/advertisements/createAdvertisement", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) throw new Error(result.error || "Server error");

    alert("Offer created successfully!");
    window.location.href = "/client/page/company/home.html";
  } catch (err) {
    console.error(err);
    alert("Error while creating offer.");
  }
});

cancelBtn.addEventListener("click", () => {
  window.location.href = "/client/page/company/home.html";
});
