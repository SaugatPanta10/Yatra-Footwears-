document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorMsg = document.getElementById('error-msg');

  // Retrieve the stored credentials from localStorage
  const storedUsername = localStorage.getItem('username');
  const storedPassword = localStorage.getItem('password');

  // Check if fields are empty
  if (username === '' || password === '') {
    errorMsg.textContent = 'Please fill in all fields.';
  } else {
    // Check if the entered username and password match the stored ones
    if (username === storedUsername && password === storedPassword) {
      errorMsg.textContent = ''; // Clear any previous error message
      alert('Login successful');
      window.location.href = 'home.html';  // Example redirection to home page
    } else {
      errorMsg.textContent = 'Invalid username or password.'; // Show error if credentials don't match
    }
  }
});
