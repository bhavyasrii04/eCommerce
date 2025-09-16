// Signup
document.getElementById("signup-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("signup-username").value;
  const password = document.getElementById("signup-password").value;

  if (localStorage.getItem(username)) {
    alert("User already exists! Please login.");
  } else {
    localStorage.setItem(username, password);
    alert("Signup successful! You can now login.");
  }
});

// Login
document.getElementById("login-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  const storedPassword = localStorage.getItem(username);

  if (storedPassword && storedPassword === password) {
    alert("Login successful! Redirecting to shop...");
    localStorage.setItem("loggedInUser", username);
    window.location.href = "index.html"; // Redirect to shop
  } else {
    alert("Invalid username or password!");
  }
});
