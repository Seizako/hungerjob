import { getAllAdvertisements, getAdvertisementById } from "./handler/advertisements.js";

document.addEventListener("DOMContentLoaded", async () => {
  await getAllAdvertisements();
  await getAdvertisementById();
});