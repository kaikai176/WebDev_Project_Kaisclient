document.getElementById("contactForm").addEventListener("submit", function (event) {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !phone || !message) {
    alert("Please fill in all fields.");
    event.preventDefault();
    return;
  }

  const namePattern = /^[a-zA-Z\s]+$/;

  if (!namePattern.test(name)) {
    alert("Please enter a valid name (letters and spaces only).");
    event.preventDefault();
    return;
  }

  alert("Your message has been submitted successfully!");
});