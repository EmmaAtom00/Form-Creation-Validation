// This ensures your JavaScript runs after the entire HTML document has been loaded.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registration-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent form submission

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const feedbackDiv = document.getElementById("form-feedback");

    let isValid = true,
      messages = [];

    if (username.length < 3) {
      isValid = false;
      messages.push("Username must be at least 3 characters.");
    }

    if (!email.includes("@") || !email.includes(".")) {
      isValid = false;
      messages.push("Please enter a valid email containing '@' and '.'.");
    }

    if (password.length < 8) {
      isValid = false;
      messages.push("Password must be at least 8 characters.");
    }

    // Make feedbackDiv visible
    feedbackDiv.style.display = "block";

    // If everything is valid
    if (isValid) {
      feedbackDiv.textContent = "Registration successful!";
      feedbackDiv.style.color = "#28a745"; // green
    }

    // If validation failed
    else {
      feedbackDiv.innerHTML = messages.join("<br>");
      feedbackDiv.style.color = "#dc3545"; // red
    }
  });
});
