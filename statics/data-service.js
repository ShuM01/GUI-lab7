export async function registerEvent(state) {
  const response = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-API-Key": "my-secret-key" },
    body: JSON.stringify({
      eventDate: state.eventDate,
      tickets: state.tickets,
      termsAccepted: state.termsAccepted
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text);
  }

  return await response.text();
}
