document.addEventListener("DOMContentLoaded", async () => {
  const header = document.querySelector("header");

  const navbar = await fetch("/client/components/header.html");
  const response = await navbar.text();
  header.innerHTML = response;

  const navLinks = document.getElementById("nav-links");
  if (!navLinks) {
    console.error("⚠️ nav-links introuvable dans header.html");
    return;
  }

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const currentPage = window.location.pathname.split("/").pop();

  const linkClassBase =
    "relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#003a9b] hover:after:w-full after:transition-all after:duration-300";
  const activeClass = "text-[#003a9b] font-semibold after:w-full";

  const createLink = (href, text) => {
    const isActive = currentPage && href.endsWith(currentPage);
    const linkClass = isActive ? `${linkClassBase} ${activeClass}` : linkClassBase;
    return `<a href="${href}" class="${linkClass}">${text}</a><p>|</p>`;
  };

  if (token) {
    if (role === "professional") {
      navLinks.innerHTML = `
        ${createLink("/client/page/dashboard.html", "Dashboard")}
        ${createLink("/client/page/my-offers.html", "My offers")}
        <button id="logout-btn" class="text-red-600 font-semibold cursor-pointer hover:underline hover:opacity-90 transition-opacity duration-200">
          Logout
        </button>
      `;
    } else {
      navLinks.innerHTML = `
        ${createLink("/client/page/dashboard.html", "Dashboard")}
        ${createLink("/client/page/profile.html", "Profile")}
        <button id="logout-btn" class="text-red-600 font-semibold cursor-pointer hover:underline hover:opacity-90 transition-opacity duration-200">
          Logout
        </button>
      `;
    }

    const logoutBtn = document.getElementById("logout-btn");
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("user");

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
      ${createLink("/client/page/auth/signup.html", "Sign up")}
      ${createLink("/client/page/auth/login.html", "Log in")}
      ${createLink("#", "Companies")}
    `;
  }
});
