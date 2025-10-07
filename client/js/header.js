document.addEventListener("DOMContentLoaded", async () => {
    const header = document.getElementsByTagName("header")[0];
    const navbar = await fetch("../components/header.html");
    const response = await navbar.text();

    header.innerHTML = response;
})