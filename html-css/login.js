const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const savedEmail = localStorage.getItem("email");
const savedPassword = localStorage.getItem("password");

if (savedEmail) {
    emailInput.value = savedEmail;
}
if (savedPassword) {
    passwordInput.value = savedPassword;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    localStorage.setItem("email", emailInput.value);
    localStorage.setItem("password", passwordInput.value);
});
