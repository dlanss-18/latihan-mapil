const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "12345") {
    message.textContent = "Login berhasil!";
    message.className = "message success";
  } else {
    message.textContent = "Username atau password salah.";
    message.className = "message error";
  }
});
