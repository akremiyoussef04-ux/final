const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (nameInput.value.trim() === "") {
    nameInput.classList.add("error-border");
    nameInput.nextElementSibling.textContent = "Name is required";
  } else {
    nameInput.classList.remove("error-border");
    nameInput.nextElementSibling.textContent = "";
  }

  if (emailInput.value.trim() === "") {
    emailInput.classList.add("error-border");
    emailInput.nextElementSibling.textContent = "Email is required";
  } else {
    emailInput.classList.remove("error-border");
    emailInput.nextElementSibling.textContent = "";
  }

  if (passwordInput.value.trim() === "") {
    passwordInput.classList.add("error-border");
    passwordInput.nextElementSibling.textContent = "Password is required";
  } else {
    passwordInput.classList.remove("error-border");
    passwordInput.nextElementSibling.textContent = "";
  }
});





const btn = document.getElementById("modeToggle");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});