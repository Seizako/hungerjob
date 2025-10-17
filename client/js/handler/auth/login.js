const mainContainer = document.querySelector("main");

export async function getUser(){
    const form = `
        <div class="container-add">
            <div class="container-add-item">
                <div class="flex justify-center p-4">
                    <h4 class="text-white text-2xl font-semibold">Login</h4>
                </div>
                <div class="p-6 add-item-content">
                    <form action="#" class="flex flex-col items-center gap-4 w-full">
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
                                placeholder="Enter your password"
                                required
                                class="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003a9b]"
                            >
                            <hr>
                        </div>
                        <button 
                            type="submit" 
                            class="btn-learn-more px-6 py-2 text-white bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200 self-center"
                            >
                            Log in
                        </button>
                    </form>
                    <div class="flex flex-col items-end gap-2 mt-6">
                        <aside class="text-sm">You already have an account?</aside>
                        <button class="btn-learn-more px-6 py-2 bg-[#003a9b] hover:bg-[#002b75] rounded-full shadow-md transition-all duration-200">
                            <a href="/client/page/auth/signup.html">Sign up</a>
                        </button>
                    </div>
                </div>
        </div>
        <div class="text-white flex justify-end gap-4 items-center container-detail"></div>
        </div>
  `;
    mainContainer.innerHTML = form; 
}