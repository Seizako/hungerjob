document.addEventListener("DOMContentLoaded", async () => {
  const header = document.querySelector("header");
  const navbar = await fetch("/client/components/header.html");
  const response = await navbar.text();
  header.innerHTML = response;

  const navLinks = document.getElementById("nav-links");
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const linkClass = "relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#003a9b] hover:after:w-full after:transition-all after:duration-300";

  if (token) {
    if (role === "professional") {
      navLinks.innerHTML = `
        <a href="/client/page/dashboard.html" class="${linkClass}">Dashboard</a>
        <p>|</p>
        <a href="/client/page/my-offers.html" class="${linkClass}">My offers</a>
        <p>|</p>
        <button id="logout-btn" class="text-red-600 font-semibold cursor-pointer hover:underline hover:opacity-90 transition-opacity duration-200">
          Logout
        </button>
      `;
    } else {
      navLinks.innerHTML = `
        <a href="/client/page/dashboard.html" class="${linkClass}">Dashboard</a>
        <p>|</p>
        <a href="/client/page/profile.html" class="${linkClass}">Profile</a>
        <p>|</p>
        <button id="logout-btn" class="text-red-600 font-semibold cursor-pointer hover:underline hover:opacity-90 transition-opacity duration-200">
          Logout
        </button>
      `;
    }

    const logoutBtn = document.getElementById("logout-btn");
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("role");

      logoutBtn.disabled = true;
      logoutBtn.textContent = "Logging out...";
      logoutBtn.classList.add("opacity-70", "cursor-not-allowed");

      setTimeout(() => {
        alert("You have been logged out.");
        window.location.href = "/client/";
      }, 1000);
    });
  } else {
    navLinks.innerHTML = `
      <a href="/client/page/auth/signup.html" class="${linkClass}">Sign up</a>
      <p>|</p>
      <a href="/client/page/auth/login.html" class="${linkClass}">Log in</a>
      <p>|</p>
      <a href="#" class="${linkClass}">Companies</a>
    `;
  }
});