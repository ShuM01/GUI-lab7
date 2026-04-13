import { state } from "./state.js";
import { showError, clearError } from "./render.js";
import { registerEvent } from "./data-service.js";

document.getElementById("eventForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  let valid = true;

  state.eventDate = document.getElementById("eventDate").value;
  clearError("dateError");
  if (!state.eventDate || new Date(state.eventDate) <= new Date()) {
    showError("dateError", "⚠ Date must be in the future.");
    valid = false;
  }

  state.tickets = parseInt(document.getElementById("tickets").value, 10);
  clearError("ticketsError");
  if (Number.isNaN(state.tickets) || state.tickets < 1 || state.tickets > 5) {
    showError("ticketsError", "⚠ Tickets must be between 1 and 5.");
    valid = false;
  }

  state.termsAccepted = document.getElementById("terms").checked;
  clearError("termsError");
  if (!state.termsAccepted) {
    showError("termsError", "⚠ You must agree to the Terms & Conditions.");
    valid = false;
  }

  if (valid) {
    try {
      const msg = await registerEvent(state);
      alert(msg);
    } catch (err) {
      alert(err.message);
    }
  }
});
