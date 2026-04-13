export function showError(id, message) {
  const el = document.getElementById(id);
  el.textContent = message;
}

export function clearError(id) {
  const el = document.getElementById(id);
  el.textContent = "";
}
