const mainContainer = document.querySelector("main");

export async function createUser(autocompleteAdresse) {
    const form = `
        <div class="bg-[#003a9b] border border-[#E4144F] rounded-xl shadow-md hover:shadow-lg transition-all duration-300 w-11/12 sm:w-4/5 lg:w-3/5 mx-auto my-6 sm:my-10 p-3 sm:p-6">
            <div class="bg-[#E4144F] text-white rounded-t-xl">
                <div class="flex justify-center p-4">
                    <h4 class="text-2xl sm:text-3xl font-semibold">Sign up</h4>
                </div>
                <div class="bg-white text-black p-4 sm:p-6 rounded-b-xl">
                    <form action="#" class="flex flex-col items-center gap-6 sm:gap-8 w-full">
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="firstname" class="text-sm sm:text-base font-medium mb-1">Firstname :</label>
                            <input 
                                type="text" 
                                id="firstname" 
                                placeholder="Enter your firstname"
                                required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="lastname" class="text-sm sm:text-base font-medium mb-1">Lastname :</label>
                            <input 
                                type="text" 
                                id="lastname" 
                                placeholder="Enter your lastname"
                                required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="mail" class="text-sm sm:text-base font-medium mb-1">Email :</label>
                            <input 
                                type="email" 
                                id="mail" 
                                placeholder="Enter your email"
                                required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="password" class="text-sm sm:text-base font-medium mb-1">Password :</label>
                            <input 
                                type="password" 
                                id="password"
                                placeholder="Enter your password"
                                required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                            <label for="confirm-password" class="text-sm sm:text-base font-medium mb-1 mt-2">Confirm password :</label>
                            <input 
                                type="password" 
                                id="confirm-password"
                                placeholder="Confirm your password"
                                required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="phone" class="text-sm sm:text-base font-medium mb-1">Phone number :</label>
                            <input 
                                type="tel" 
                                id="phone"
                                placeholder="Enter your phone number"
                                required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4 relative">
                            <label for="addres" class="text-sm sm:text-base font-medium mb-1">Address :</label>
                            <input 
                                type="text" 
                                id="addres"
                                placeholder="Enter your address"
                                required
                                class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                            <ul id="suggestions" class="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-lg shadow-md mt-1 z-10 hidden"></ul>
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="birthdate" class="text-sm sm:text-base font-medium mb-1">Birthdate :</label>
                            <input 
                                type="date" 
                                id="birthdate"
                                required
                                class="cursor-pointer p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="sex" class="text-sm sm:text-base font-medium mb-1">Sex :</label>
                            <div class="flex justify-around gap-6">
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="sex" value="male" checked class="cursor-pointer accent-[#003a9b]">
                                    <span>Male</span>
                                </label>
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="sex" value="female" class="cursor-pointer accent-[#003a9b]">
                                    <span>Female</span>
                                </label>
                            </div>
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="intro" class="text-sm sm:text-base font-medium mb-1">Introduction :</label>
                            <textarea id="intro" rows="2" class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"></textarea>
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4">
                            <label for="description" class="text-sm sm:text-base font-medium mb-1">Description :</label>
                            <textarea id="description" rows="5" required class="p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"></textarea>
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4 gap-2">
                            <label for="file-input" class="text-sm sm:text-base font-medium">Documents :</label>
                            <aside class="text-xs sm:text-sm text-gray-600 mb-1"><em>Only PDF files</em></aside>
                            <label id="drop-zone" class="border border-gray-300 rounded-lg p-4 text-center text-sm sm:text-base text-gray-500 cursor-pointer hover:bg-gray-50 transition">
                                Drop your resume and cover letter here, or click to upload.
                                <input type="file" id="file-input" multiple accept="application/pdf" hidden />
                            </label>
                            <ul id="preview" class="text-sm text-gray-700"></ul>
                            <button id="clear-btn" class="mt-2 px-5 py-2 bg-[#003a9b] hover:bg-[#002b75] text-white rounded-full shadow-md transition-all duration-200 self-center text-sm sm:text-base">Clear</button>
                            <hr class="border-[#E4144F] opacity-70 my-4">
                        </div>
                        <div class="flex flex-col w-full sm:w-3/4 relative">
                            <div class="flex items-center justify-between">
                                <label for="accountType" class="text-sm sm:text-base font-medium mb-1">Account type :</label>
                                <button type="button" id="info-btn" class="text-[#003a9b] text-lg font-bold hover:text-[#002b75]">?</button>
                            </div>
                            <div class="flex justify-around gap-6">
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="accountType" value="individual" checked class="accent-[#003a9b] cursor-pointer">
                                    <span>Individual</span>
                                </label>
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="accountType" value="professional" class="accent-[#003a9b] cursor-pointer">
                                    <span>Professional</span>
                                </label>
                            </div>
                            <div id="tooltip" class="hidden absolute right-0 top-6 w-64 bg-white text-gray-700 text-sm rounded-lg shadow-lg border border-gray-200 p-3 z-20 transition-opacity duration-200 opacity-0">
                                <p class="font-semibold mb-1 text-[#003a9b]">Account types:</p>
                                <p><strong>Individual:</strong> personal user looking for job offers.</p>
                                <p><strong>Professional:</strong> company or recruiter creating job offers.</p>
                            </div>
                        </div>
                        <button 
                            type="submit" 
                            class="w-3/4 sm:w-2/3 md:w-1/2 lg:w-1/3 px-6 py-2 text-white bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200"
                        >
                            Signup
                        </button>
                    </form>
                    <div class="flex flex-col items-center sm:items-end gap-3 mt-6 text-center sm:text-right">
                        <aside class="text-sm text-gray-700">You already have an account?</aside>
                        <a href="/client/page/auth/login.html" class="bg-[#003a9b] hover:bg-[#002b75] text-white px-6 py-2 rounded-full shadow-md transition-all duration-200 text-sm sm:text-base">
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

    const addressValue = document.getElementById('addres');
    const suggestions = document.getElementById('suggestions');
    addressValue.addEventListener("input", async (e) => {
        const query = e.target.value.trim();
        if (!query) {
            suggestions.classList.add("hidden");
            return;
        }
        const results = await autocompleteAdresse(query);
        suggestions.innerHTML = '';
        if (results && results.length > 0) {
            results.forEach(result => {
                const li = document.createElement('li');
                li.textContent = result;
                li.className = "cursor-pointer bg-white hover:bg-gray-100 border-b border-gray-200 p-2";
                li.addEventListener("click", () => {
                    addressValue.value = result;
                    suggestions.classList.add('hidden');
                });
                suggestions.appendChild(li);
            });
            suggestions.classList.remove("hidden");
        } else {
            suggestions.classList.add("hidden");
        }
    });

    const dropZone = document.getElementById("drop-zone");
    const preview = document.getElementById("preview");
    const clearBtn = document.getElementById("clear-btn");
    const input = document.getElementById("file-input");

    input.addEventListener("change", () => displayPDFs(input.files));
    dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "copy";
    });
    dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        const files = [...e.dataTransfer.files].filter((file) => file.type === "application/pdf");
        if (files.length === 0) {
            alert("Only PDF files are accepted.");
            return;
        }
        displayPDFs(files);
    });

    function displayPDFs(files) {
        preview.innerHTML = "";
        for (const file of files) {
            const li = document.createElement("li");
            li.className = "flex items-center gap-2 text-sm text-gray-800";
            li.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="red" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M14 4.5V14a2 2 0 0 1-2 2h-1v-1h1a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM1.6 11.85H0v3.999h.791v-1.342h.803q.43 0 .732-.173.305-.175.463-.474a1.4 1.4 0 0 0 .161-.677q0-.375-.158-.677a1.2 1.2 0 0 0-.46-.477q-.3-.18-.732-.179m.545 1.333a.8.8 0 0 1-.085.38.57.57 0 0 1-.238.241.8.8 0 0 1-.375.082H.788V12.48h.66q.327 0 .512.181.185.183.185.522m1.217-1.333v3.999h1.46q.602 0 .998-.237a1.45 1.45 0 0 0 .595-.689q.196-.45.196-1.084 0-.63-.196-1.075a1.43 1.43 0 0 0-.589-.68q-.396-.234-1.005-.234zm.791.645h.563q.371 0 .609.152a.9.9 0 0 1 .354.454q.118.302.118.753a2.3 2.3 0 0 1-.068.592 1.1 1.1 0 0 1-.196.422.8.8 0 0 1-.334.252 1.3 1.3 0 0 1-.483.082h-.563zm3.743 1.763v1.591h-.79V11.85h2.548v.653H7.896v1.117h1.606v.638z"/>
                </svg>
                <span>${file.name}</span>
                <em class="text-xs text-gray-600">(${(file.size / 1024).toFixed(1)} KB)</em>
            `;
            preview.appendChild(li);
        }
    }

    clearBtn.addEventListener("click", (e) => {
        e.preventDefault();
        preview.innerHTML = "";
    });

    const formu = document.querySelector("form");
    formu.addEventListener("submit", async (e) => {
        e.preventDefault();

        const firstName = document.getElementById('firstname').value.trim();
        const lastName = document.getElementById('lastname').value.trim();
        const mail = document.getElementById('mail').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const phone = document.getElementById('phone').value.trim();
        const addres = document.getElementById('addres').value.trim();
        const birthdate = document.getElementById('birthdate').value;
        const sex = document.querySelector('input[name="sex"]:checked').value;
        const description = document.getElementById('description').value.trim();
        const intro = document.getElementById('intro').value.trim();
        const accountType = document.querySelector('input[name="accountType"]:checked').value;

        if (password !== confirmPassword) return alert("Passwords do not match!");

        const peopleData = {
            firstname: firstName,
            lastname: lastName,
            email: mail,
            password,
            phone,
            address: addres,
            birthdate,
            sex,
            intro,
            description,
            accountType
        };

        try {
            const response = await fetch("http://localhost:3000/api/users/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(peopleData),
            });

            if (response.ok) {
                alert("Account created successfully! Redirecting...");
                window.location.href = "/client/page/auth/login.html";
            } else {
                const error = await response.json();
                alert(`Error: ${error.error || "Unknown server error"}`);
            }
        } catch (err) {
            console.error(err);
            alert("Network or server error");
        }
    });
}
