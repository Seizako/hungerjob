document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("You must be logged in to access this page.");
    window.location.href = "/client/page/auth/login.html";
    return;
  }
});
