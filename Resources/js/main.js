// ===== Sidebar =====
const sidebar = document.querySelector(".nav-sidebar");
const toggleButton = document.querySelector(".btn-toggle-nav");
let isOpen = false;

function updateSidebar() {
  if (!sidebar) return; // this page has no sidebar

  sidebar.style.width = isOpen ? "272px" : "50px";
  toggleButton.style.transform = isOpen ? "rotate(90deg)" : "rotate(0deg)";

  sidebar.querySelectorAll("li").forEach((item) => {
    item.style.transition = "opacity 0.3s, visibility 0.3s";
    item.style.opacity = isOpen ? "1" : "0";
    item.style.visibility = isOpen ? "visible" : "hidden";
  });
}

// Called by onclick="toggleNav()" in index.html
function toggleNav() {
  sidebar.style.transition = "width 0.8s";
  toggleButton.style.transition = "transform 0.s";
  isOpen = !isOpen;
  updateSidebar();
}

updateSidebar(); // start closed

// ===== Login =====
const form = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const modal = document.querySelector(".modal");
const modalMessage = modal ? modal.querySelector("p") : null;

// Practice login only: anyone can read these in the browser
const validUname = "Taylor";
const validPwd = "Swift";

function hideModal() {
  if (!modal) return;
  modal.style.display = "none";
  modal.classList.remove("active");
}

function showModal(message) {
  if (!modal) return;
  if (modalMessage) modalMessage.textContent = message;
  modal.style.display = "block";
  modal.classList.add("active");
}

// Called by the TRY AGAIN button
function dismissModal() {
  hideModal();
  if (passwordInput) passwordInput.value = "";
  if (usernameInput) usernameInput.focus();
}

function validCredentials(username, password) {
  return username === validUname && password === validPwd;
}

// Called by the LOG IN button (also runs when Enter is pressed)
function validateLogin() {
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    showModal("Enter username and password");
  } else if (validCredentials(username, password)) {
    window.location.href = "index.html";
  } else {
    showModal("Incorrect username or password");
  }
}

hideModal(); // hidden when the page loads

// Stop the default form submission, which would reload the page
if (form) {
  form.addEventListener("submit", (event) => event.preventDefault());
}