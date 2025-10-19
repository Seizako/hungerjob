document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  if (token) {
    alert("You are already logged in!");
    window.location.href = "/client/";
  }
});
