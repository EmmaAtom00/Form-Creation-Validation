document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registration-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent form submission

    const usernameInput = document.getElementById("username").value.trim();
    const emailInput = document.getElementById("email").value.trim();
    const passwordInput = document.getElementById("password").value.trim();
    const feedbackDiv = document.getElementById("form-feedback");

    let isValid = true,
      messages = [];

    if (usernameInput.length < 3) {
      isValid = false;
      messages.push("Username must be at least 3 characters.");
    }

    if (!emailInput.includes("@") || !emailInput.includes(".")) {
      isValid = false;
      messages.push("Please enter a valid email containing '@' and '.'.");
    }

    if (passwordInput.length < 8) {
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
