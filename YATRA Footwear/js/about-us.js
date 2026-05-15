function validateform() {
  // Input values are gathered
  let name = document.getElementById("name").value;
  let contact = document.getElementById("contact").value;
  let email = document.getElementById("email").value;
  let feedback = document.getElementById("feedback").value;

  // Checks if any field is empty or not
  if (!name || !contact || !email || !feedback) {
    alert("Please fill up in all the fields.");
    return false;
  }

  // Checks whether contact number is numeric
  const phonenbr = /^[0-9]+$/;
  if (!phonenbr.test(contact)) {
    alert("Please enter a valid contact number (numbers only).");
    return false;
  }

  // Checks whether email format is correct
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  // If all condition meets
  alert("Form submitted successfully!Thank you");
  return true; // Allow form submission
}

// Background video parallax scroll effect

window.addEventListener("scroll", () => {
  const video = document.getElementById("bg-video");
  const scrollY = window.scrollY;
  video.style.transform = `translateY(${scrollY * -0.2}px)`; // Negative to move up
});
