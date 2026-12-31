// Hashing avoids storing readable passwords. It is NOT real security:
// anyone with access to this browser can still read or edit localStorage.
async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const hash = await hashPassword(password);
    // u.password is the old plain-text format; upgrade it on first login.
    const user = users.find(
      (u) => u.email.toLowerCase() === email &&
        (u.passwordHash === hash || u.password === password)
    );

    if (user) {
      user.passwordHash = hash;
      delete user.password;
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify({ name: user.name, email: user.email }));
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid email or password");
    }
  });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.some((u) => u.email.toLowerCase() === email);

    if (exists) {
      alert("Email already registered");
      return;
    }

    if (!name || password.length < 8) {
      alert("Enter your name and a password of at least 8 characters");
      return;
    }

    users.push({ name, email, passwordHash: await hashPassword(password) });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully");
    window.location.href = "index.html";
  });
}
