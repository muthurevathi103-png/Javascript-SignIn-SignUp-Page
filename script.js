// Toggle Password
function togglePassword(id) {
  let field = document.getElementById(id);
  field.type = field.type === "password" ? "text" : "password";
}

// Signup Validation
document.getElementById("signupForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let city = document.getElementById("city").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  let valid = true;

  if (name === "") {
    document.getElementById("nameError").innerText = "Name required";
    valid = false;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Invalid email";
    valid = false;
  }

  if (!/^\d{10}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Phone must be 10 digits";
    valid = false;
  }

  if (!/^[A-Za-z ]+$/.test(city)) {
    document.getElementById("cityError").innerText = "City must be alphabets only";
    valid = false;
  }

  if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password)) {
    document.getElementById("passwordError").innerText =
      "Password must be 8+ chars with letters & numbers";
    valid = false;
  }

  if (password !== confirmPassword) {
    document.getElementById("confirmError").innerText = "Passwords do not match";
    valid = false;
  }

  if (valid) {
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    alert("Signup successful!");
    window.location.href = "signin.html";
  }
});

// SignIn Validation
document.getElementById("signinForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value;

  let storedEmail = localStorage.getItem("userEmail");
  let storedPassword = localStorage.getItem("userPassword");

  if (email === storedEmail && password === storedPassword) {
    alert("Login successful!");
    window.location.href = "landing.html";
  } else {
    alert("Invalid credentials!");
  }
});