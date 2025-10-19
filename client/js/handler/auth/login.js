const mainContainer = document.querySelector("main");

export async function getUser() {
    const form = `
        <div class="bg-[#003a9b] border border-[#E4144F] rounded-xl shadow-md hover:shadow-lg transition-all duration-300 w-11/12 sm:w-4/5 lg:w-2/5 mx-auto my-6 sm:my-10 p-3 sm:p-6">
            <div class="bg-[#E4144F] text-white rounded-t-xl">
                <div class="flex justify-center p-4">
                    <h4 class="text-2xl sm:text-3xl font-semibold">Login</h4>
                </div>
                <div class="bg-white text-black p-6 sm:p-8 rounded-b-xl">
                    <form id="login-form" class="flex flex-col items-center gap-6 w-full">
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
                            <hr class="border-[#E4144F] opacity-70 my-4">
                        </div>
                        <button 
                            type="submit" 
                            class="w-3/4 sm:w-2/3 md:w-1/2 px-6 py-2 text-white bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200"
                        >
                            Log in
                        </button>
                    </form>
                    <div class="flex flex-col items-center sm:items-end gap-3 mt-8 text-center sm:text-right">
                        <aside class="text-sm text-gray-700">You don't have an account yet?</aside>
                        <a href="/client/page/auth/signup.html" class="bg-[#003a9b] hover:bg-[#002b75] text-white px-6 py-2 rounded-full shadow-md transition-all duration-200 text-sm sm:text-base">
                            Sign up
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;

    mainContainer.innerHTML = form;

    const loginForm = document.getElementById("login-form");
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("mail").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Please fill in both fields.");
            return;
        }
        try {
            const response = await fetch("http://localhost:3000/api/people/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });
            if (!response.ok) {
                const error = await response.json();
                alert(`${error.error || "Invalid email or password"}`);
                return;
            }
            const data = await response.json();
            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("role", data.user.role);
                localStorage.setItem("user", JSON.stringify(data.user));

                alert("Login successful! Redirecting...");
                if (data.user.role === "professional") {
                  window.location.href = "/client/page/company/home.html";
                } else {
                  window.location.href = "/client/";
                }
            } else {
                alert("Login successful!");
                window.location.href = "/client/";
            }
        } catch (err) {
            console.error("Login error:", err);
            alert("Server or network error.");
        }
    });
}
