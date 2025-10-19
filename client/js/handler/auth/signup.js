const mainContainer = document.querySelector("main");

export async function createUser(autocompleteAdresse) {
    const form = `
        <div class="bg-[#003a9b] border border-[#E4144F] rounded-xl shadow-md hover:shadow-lg transition-all duration-300 w-11/12 sm:w-4/5 lg:w-3/5 mx-auto my-6 sm:my-10 p-3 sm:p-6">
            <div class="bg-[#E4144F] text-white rounded-t-xl">
                <div class="flex justify-center p-4">
                    <h4 class="text-2xl sm:text-3xl font-semibold">Sign up</h4>
                </div>
                <div class="bg-white text-black p-4 sm:p-6 rounded-b-xl">
                    <form id="signup-form" class="flex flex-col items-center gap-6 sm:gap-8 w-full" enctype="multipart/form-data">
                        <!-- 🧍 Infos personnelles -->
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="firstname" class="text-sm sm:text-base font-medium mb-1">Firstname :</label>
                            <input type="text" id="firstname" name="firstname" placeholder="Enter your firstname" required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="lastname" class="text-sm sm:text-base font-medium mb-1">Lastname :</label>
                            <input type="text" id="lastname" name="lastname" placeholder="Enter your lastname" required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="mail" class="text-sm sm:text-base font-medium mb-1">Email :</label>
                            <input type="email" id="mail" name="email" placeholder="Enter your email" required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="password" class="text-sm sm:text-base font-medium mb-1">Password :</label>
                            <input type="password" id="password" name="password" placeholder="Enter your password" required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                            <label for="confirm-password" class="text-sm sm:text-base font-medium mb-1 mt-2">Confirm password :</label>
                            <input type="password" id="confirm-password" name="confirm-password" placeholder="Confirm your password" required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="phone" class="text-sm sm:text-base font-medium mb-1">Phone number :</label>
                            <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4 relative">
                            <label for="addres" class="text-sm sm:text-base font-medium mb-1">Address :</label>
                            <input type="text" id="addres" name="address" placeholder="Enter your address" required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                            <ul id="suggestions" class="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-lg shadow-md mt-1 z-10 hidden"></ul>
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="birthdate" class="text-sm sm:text-base font-medium mb-1">Birthdate :</label>
                            <input type="date" id="birthdate" name="birthdate" required
                                class="cursor-pointer p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="sex" class="text-sm sm:text-base font-medium mb-1">Sex :</label>
                            <div class="flex justify-around gap-6">
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="sex" value="male" checked class="accent-[#003a9b]" />
                                    <span>Male</span>
                                </label>
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="sex" value="female" class="accent-[#003a9b]" />
                                    <span>Female</span>
                                </label>
                            </div>
                        </div>

                        <!-- 💼 Type de compte -->
                        <div class="flex flex-col w-full sm:w-3/4 relative">
                            <div class="flex items-center justify-between">
                                <label for="accountType" class="text-sm sm:text-base font-medium mb-1">Account type :</label>
                                <button type="button" id="info-btn" class="text-[#003a9b] text-lg font-bold hover:text-[#002b75]">?</button>
                            </div>
                            <div class="flex justify-around gap-6">
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="accountType" value="individual" checked class="account-type accent-[#003a9b]" />
                                    <span>Individual</span>
                                </label>
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="accountType" value="professional" class="account-type accent-[#003a9b]" />
                                    <span>Professional</span>
                                </label>
                            </div>
                            <div id="tooltip" class="hidden absolute right-0 top-6 w-64 bg-white text-gray-700 text-sm rounded-lg shadow-lg border border-gray-200 p-3 z-20 transition-opacity duration-200 opacity-0">
                                <p class="font-semibold mb-1 text-[#003a9b]">Account types:</p>
                                <p><strong>Individual:</strong> personal user looking for job offers.</p>
                                <p><strong>Professional:</strong> company or recruiter creating job offers.</p>
                            </div>
                        </div>

                        <!-- 🧍 Section utilisateur -->
                        <div id="individual-section" class="w-full flex flex-col items-center gap-6 sm:gap-8">
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="intro" class="text-sm sm:text-base font-medium mb-1">Introduction :</label>
                                <textarea id="intro" name="intro" rows="2" class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]"></textarea>
                            </div>
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="description" class="text-sm sm:text-base font-medium mb-1">Description :</label>
                                <textarea id="description" name="description" rows="5" required class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]"></textarea>
                            </div>
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="resume" class="text-sm sm:text-base font-medium mb-1">Resume (CV):</label>
                                <input type="file" id="resume" name="resume" accept="application/pdf"
                                    class="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" required />
                            </div>
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="cover_letter" class="text-sm sm:text-base font-medium mb-1">Cover Letter:</label>
                                <input type="file" id="cover_letter" name="cover_letter" accept="application/pdf"
                                    class="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                            </div>
                        </div>

                        <!-- 🏢 Section pro -->
                        <div id="professional-section" class="w-full flex flex-col items-center gap-6 sm:gap-8 hidden">
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="company_name" class="text-sm sm:text-base font-medium mb-1">Company name :</label>
                                <input type="text" id="company_name" name="company_name" placeholder="Enter your company name"
                                    class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                            </div>
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="company_sector" class="text-sm sm:text-base font-medium mb-1">Activity sector :</label>
                                <input type="text" id="company_sector" name="company_sector" placeholder="e.g. Technology, Finance, Education..."
                                    class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                            </div>
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="company_description" class="text-sm sm:text-base font-medium mb-1">Company description :</label>
                                <textarea id="company_description" name="company_description" rows="4" placeholder="Describe your company..."
                                    class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]"></textarea>
                            </div>
                            <div class="flex flex-col w-full sm:w-3/4">
                                <label for="company_website" class="text-sm sm:text-base font-medium mb-1">Website :</label>
                                <input type="url" id="company_website" name="company_website" placeholder="https://example.com"
                                    class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#003a9b]" />
                            </div>
                        </div>

                        <button type="submit"
                            class="w-3/4 sm:w-2/3 md:w-1/2 lg:w-1/3 px-6 py-2 text-white bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200">
                            Signup
                        </button>
                    </form>

                    <div class="flex flex-col items-center sm:items-end gap-3 mt-6 text-center sm:text-right">
                        <aside class="text-sm text-gray-700">You already have an account?</aside>
                        <a href="/client/page/auth/login.html"
                            class="bg-[#003a9b] hover:bg-[#002b75] text-white px-6 py-2 rounded-full shadow-md transition-all duration-200 text-sm sm:text-base">
                            Login
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;

    mainContainer.innerHTML = form;

    const infoBtn = document.getElementById("info-btn");
    const tooltip = document.getElementById("tooltip");
    infoBtn.addEventListener("mouseenter", () => {
        tooltip.classList.remove("hidden");
        tooltip.classList.add("opacity-100");
    });
    infoBtn.addEventListener("mouseleave", () => {
        tooltip.classList.add("hidden");
        tooltip.classList.remove("opacity-100");
    });

    const accountTypeRadios = document.querySelectorAll(".account-type");
    const individualSection = document.getElementById("individual-section");
    const professionalSection = document.getElementById("professional-section");

    accountTypeRadios.forEach(radio => {
        radio.addEventListener("change", () => {
            if (radio.value === "professional" && radio.checked) {
                individualSection.classList.add("hidden");
                professionalSection.classList.remove("hidden");

                individualSection.querySelectorAll("[required]").forEach(input => {
                    input.dataset.wasRequired = "true";
                    input.removeAttribute("required");
                });
            } else {
                professionalSection.classList.add("hidden");
                individualSection.classList.remove("hidden");

                individualSection.querySelectorAll("[data-was-required]").forEach(input => {
                    input.setAttribute("required", "true");
                    delete input.dataset.wasRequired;
                });
            }
        });
    });

    const addressInput = document.getElementById("addres");
    const suggestions = document.getElementById("suggestions");
    addressInput.addEventListener("input", async (e) => {
        const query = e.target.value.trim();
        if (!query) {
            suggestions.classList.add("hidden");
            return;
        }

        const results = await autocompleteAdresse(query);
        suggestions.innerHTML = "";
        if (results && results.length > 0) {
            results.forEach(result => {
                const li = document.createElement("li");
                li.textContent = result;
                li.className = "cursor-pointer bg-white hover:bg-gray-100 border-b border-gray-200 p-2";
                li.addEventListener("click", () => {
                    addressInput.value = result;
                    suggestions.classList.add("hidden");
                });
                suggestions.appendChild(li);
            });
            suggestions.classList.remove("hidden");
        } else {
            suggestions.classList.add("hidden");
        }
    });

    const formu = document.querySelector("#signup-form");
    formu.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(formu);

        if (formData.get("password") !== formData.get("confirm-password")) {
            return alert("Passwords do not match!");
        }

        try {
            const response = await fetch("http://localhost:3000/api/people/register", {
                method: "POST",
                body: formData
            });

            const text = await response.text();
            let data;
            try {
                data = JSON.parse(text);
            } catch {
                data = { message: text };
            }

            if (response.ok) {
                alert(data.message || "Account created successfully!");
                window.location.href = "/client/page/auth/login.html";
            } else {
                alert(`Error: ${data.error || "Unknown server error"}`);
            }
        } catch (err) {
            console.error("Network error:", err);
            alert("Network or server error");
        }
    });
}
