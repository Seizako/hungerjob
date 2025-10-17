
const mainContainer = document.querySelector("main");

export async function createUser(autocompleteAdresse) {
    const form = `
        <div class="container-add">
            <div class="container-add-item">
                <div class="flex justify-center p-4">
                    <h4 class="text-white text-2xl font-semibold">Sign up</h4>
                </div>
                <div class="p-6 add-item-content">
                    <form action="#" class="flex flex-col items-center gap-4 w-full">
                        <div class="flex flex-col w-3/4">
                            <label for="firstname" class="text-sm font-medium mb-1">Firstname :</label>
                            <input 
                                type="text" 
                                id="firstname" 
                                placeholder="Enter your firstname"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="lastname" class="text-sm font-medium mb-1">Lastname :</label>
                            <input 
                                type="text" 
                                id="lastname" 
                                placeholder="Enter your lastname"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="mail" class="text-sm font-medium mb-1">Email :</label>
                            <input 
                                type="email" 
                                id="mail" 
                                placeholder="Enter your email"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="password" class="text-sm font-medium mb-1">Password :</label>
                            <input 
                                type="password" 
                                id="password"
                                placeholder="Enter one password"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                            <label for="confirm-password" class="text-sm font-medium mb-1">Confirm password :</label>
                            <input 
                                type="password" 
                                id="confirm-password"
                                placeholder="Confirm your password"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="phone" class="text-sm font-medium mb-1">Phone number :</label>
                            <input 
                                type="tel" 
                                id="phone"
                                pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" 
                                placeholder="Enter your phone number"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-3/4 relative">
                            <label for="addres" class="text-sm font-medium mb-1">Address :</label>
                            <input 
                                type="text" 
                                id="addres"
                                placeholder="Enter your address"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                            <ul id="suggestions" 
                                class="absolute top-full left-0 w-full border border-gray-200 rounded-lg shadow-md mt-1 z-10 hidden">
                            </ul>
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="birthdate" class="text-sm font-medium mb-1">Birthdate :</label>
                            <input 
                                type="date" 
                                id="birthdate"
                                pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" 
                                required
                                class="cursor-pointer p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="sex" class="text-sm font-medium mb-1">Sex :</label>
                            <div class="flex justify-around"> 
                                <div> 
                                    <input 
                                    type="radio"
                                    id="male"
                                    name="sex"
                                    value="male"
                                    checked
                                    class="cursor-pointer p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                                    >
                                    <label for="male">Male</label>
                                </div>
                                <div> 
                                    <input 
                                    type="radio" 
                                    id="female"
                                    name="sex"
                                    value="female"
                                    pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" 
                                    class="cursor-pointer p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                                    >
                                    <label for="female">Female</label>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="intro" class="text-sm font-medium mb-1">Introduction :</label>
                            <textarea id="intro" name="intro" rows="2" class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"></textarea>
                        </div>
                        <div class="flex flex-col w-3/4">
                            <label for="description" class="text-sm font-medium mb-1">Description :</label>
                            <textarea id="description" name="description" rows="5" cols="33" required class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"></textarea>
                        </div>
                        <div class="flex flex-col w-3/4 gap-1">
                            <label for="file-input" class="text-sm font-medium ">Documents :</label>
                            <aside class="mb-1"><em>Only PDF files</em></aside>
                            <label id="drop-zone">
                                Drop your resume and cover letter here, or click to upload.
                                <input type="file" id="file-input" multiple accept="application/pdf" />
                            </label>
                            <ul id="preview"></ul>
                            <button id="clear-btn" class="btn-learn-more px-6 py-2 bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200 w-fit! self-center">Clear</button>
                            <hr>
                        </div>
                        <button 
                            type="submit" 
                            class="btn-learn-more px-6 py-2 text-white bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200 self-center"
                            >
                            Signup
                        </button>
                    </form>
                    <div class="flex flex-col items-end gap-2 mt-6">
                        <aside class="text-sm">You already have an account?</aside>
                        <button class="btn-learn-more px-6 py-2 bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200">
                            <a href="/client/page/auth/login.html">Login</a>                        </button>
                    </div>
                </div>
        </div>
        <div class="text-white flex justify-end gap-4 items-center container-detail"></div>
        </div>
  `;

    mainContainer.innerHTML = form; 
    const addressValue = document.getElementById('addres');
    const suggestions = document.getElementById('suggestions'); 
    addressValue.addEventListener("input", async (e) => {
        const query = e.target.value.trim();
        if(!query) {
            suggestions.classList.add("hidden");
            return;
        }
    const results = await autocompleteAdresse(query);
    
    suggestions.innerHTML = '';
    if(results && results.length > 0) {
        results.forEach(result => {
            const li = document.createElement('li');
            li.textContent = result;
            li.className = 
               "cursor-pointer top-full left-0 w-full bg-white border border-gray-200 rounded-lg shadow-md mt-1 z-10";
            li.addEventListener("click", () => {
                addressValue.value = result;
                suggestions.classList.add('hidden');
            })
            suggestions.appendChild(li);
        });
        suggestions.classList.remove("hidden");
    } else {
        suggestions.classList.add("hidden");
    }
    })

    const dropZone = document.getElementById("drop-zone");
    const preview = document.getElementById("preview");
    const clearBtn = document.getElementById("clear-btn");
    const input = document.getElementById("file-input");

    input.addEventListener("change", (e) => {
        displayPDFs(input.files)
    })
    dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    const fileItems = [...e.dataTransfer.items].filter(
        (item) => item.kind === "file"
    );
    if (fileItems.some((item) => item.type === "application/pdf")) {
        e.dataTransfer.dropEffect = "copy";
    } else {
        e.dataTransfer.dropEffect = "none";
    }
    });

    dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    const files = [...e.dataTransfer.files].filter(
        (file) => file.type === "application/pdf"
    );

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
            li.className = "flex items-center gap-2 text-sm text-white";
            li.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="red" class="bi bi-filetype-pdf" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M14 4.5V14a2 2 0 0 1-2 2h-1v-1h1a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM1.6 11.85H0v3.999h.791v-1.342h.803q.43 0 .732-.173.305-.175.463-.474a1.4 1.4 0 0 0 .161-.677q0-.375-.158-.677a1.2 1.2 0 0 0-.46-.477q-.3-.18-.732-.179m.545 1.333a.8.8 0 0 1-.085.38.57.57 0 0 1-.238.241.8.8 0 0 1-.375.082H.788V12.48h.66q.327 0 .512.181.185.183.185.522m1.217-1.333v3.999h1.46q.602 0 .998-.237a1.45 1.45 0 0 0 .595-.689q.196-.45.196-1.084 0-.63-.196-1.075a1.43 1.43 0 0 0-.589-.68q-.396-.234-1.005-.234zm.791.645h.563q.371 0 .609.152a.9.9 0 0 1 .354.454q.118.302.118.753a2.3 2.3 0 0 1-.068.592 1.1 1.1 0 0 1-.196.422.8.8 0 0 1-.334.252 1.3 1.3 0 0 1-.483.082h-.563zm3.743 1.763v1.591h-.79V11.85h2.548v.653H7.896v1.117h1.606v.638z"/>
            </svg>  
            <span class ="text-black" text-s>${file.name}</span> 
            <em class="text-black text-xs">(${(file.size / 1024).toFixed(1)} KB)</em>
            `;
            preview.appendChild(li);
        }
    }

    clearBtn.addEventListener("click", (e) => {
        e.preventDefault();
        preview.innerHTML = "";
    });
}