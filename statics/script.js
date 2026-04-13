document.getElementById("eventForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let valid = true;

  // Event Date validation
  const eventDate = document.getElementById("eventDate").value;
  const dateError = document.getElementById("dateError");
  dateError.textContent = "";
  if (!eventDate || new Date(eventDate) <= new Date()) {
    dateError.textContent = "⚠ Date must be in the future.";
    valid = false;
  }

  // Tickets validation
  const tickets = document.getElementById("tickets").value;
  const ticketsError = document.getElementById("ticketsError");
  ticketsError.textContent = "";
  if (tickets < 1 || tickets > 5) {
    ticketsError.textContent = "⚠ Tickets must be between 1 and 5.";
    valid = false;
  }

  // Terms validation
  const terms = document.getElementById("terms").checked;
  const termsError = document.getElementById("termsError");
  termsError.textContent = "";
  if (!terms) {
    termsError.textContent = "⚠ You must agree to the Terms & Conditions.";
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
    // Here you’d send data to your API with fetch()
  }
});
