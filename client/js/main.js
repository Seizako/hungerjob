import { getAllAdvertisements, getAdvertisementById } from "./handler/advertisements.js";
import { createUser } from "./handler/auth/signup.js";
import { getUser } from "./handler/auth/login.js";
import { autocompleteAdresse } from "./handler/address.js";

document.addEventListener("DOMContentLoaded", async () => {
  if(location.pathname == "/client/") {
    await getAllAdvertisements();
    await getAdvertisementById();
  }
  if(location.pathname == "/client/page/auth/signup.html") {
    await createUser(autocompleteAdresse);
  }
  if(location.pathname == "/client/page/auth/login.html") {
    await getUser();
  }
});