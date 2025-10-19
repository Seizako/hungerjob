import { getAllAdvertisements, getAdvertisementById, displayAd } from "./handler/advertisements.js";
import { createUser } from "./handler/auth/signup.js";
import { getUser } from "./handler/auth/login.js";
import { autocompleteAdresse } from "./handler/address.js";

document.addEventListener("DOMContentLoaded", async () => {
  if (location.pathname === "/client/" || location.pathname === "/client/index.html") {
    await getAllAdvertisements();
    await getAdvertisementById();
  }

  if (location.pathname === "/client/page/auth/signup.html") {
    await createUser(autocompleteAdresse);
  }

  if (location.pathname === "/client/page/auth/login.html") {
    await getUser();
  }

  if (location.pathname === "/client/page/dashboard.html") {
    console.log("Dashboard page loaded.");
  }

  if (location.pathname === "/client/page/profile.html") {
    console.log("Profile page loaded.");
  }
});

export { displayAd, getAllAdvertisements, getAdvertisementById };
