// Load user data
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

// Save helper
function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

// Signup
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("signupUsername").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (users.some(u => u.email === email)) {
      alert("⚠️ Email already registered. Try logging in.");
      return;
    }

    users.push({ username, email, password });
    saveUsers();
    alert("✅ Account created successfully!");
    window.location.href = "login.html";
  });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      alert("❌ Invalid email or password.");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    alert(`👋 Welcome back, ${user.username}!`);
    window.location.href = "index.html";
  });
}

// Logout function (call this from header or profile page)
function logout() {
  localStorage.removeItem("currentUser");
  alert("👋 Logged out successfully!");
  window.location.href = "login.html";
}