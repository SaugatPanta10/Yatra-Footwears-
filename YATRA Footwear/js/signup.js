document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form from submitting

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    // Check if fields are empty
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    // Email validation regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Password length check
    if (password.length < 8) {
      alert("Password must be at least 8 characters long.");
      return;
    }

    // Password match check
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Store username and password in localStorage
    localStorage.setItem("username", name);
    localStorage.setItem("password", password);

    alert("Sign-up successful!");
    form.reset(); // Optional: Clear the form
  });
});
