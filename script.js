// Appointment form validation and feedback
document.getElementById("appointmentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("form-message");

  if (!name || !email || !date) {
    feedback.textContent = "Please fill out all required fields.";
    feedback.style.color = "red";
    return;
  }

  feedback.textContent = "Appointment booked successfully!";
  feedback.style.color = "green";

  // Reset form after 2 seconds
  setTimeout(() => {
    document.getElementById("appointmentForm").reset();
    feedback.textContent = "";
  }, 2000);
});
