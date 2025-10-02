const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const formTitle = document.getElementById("form-title");
const mainBtn = document.getElementById("main-btn");

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
});

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  formTitle.innerText = "Login";
  mainBtn.innerText = "Login";
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  formTitle.innerText = "Sign Up";
  mainBtn.innerText = "Sign Up";
});

function togglePassword() {
  const pass = document.getElementById("password");
  if (pass.type === "password") {
    pass.type = "text";
  } else {
    pass.type = "password";
  }
}
