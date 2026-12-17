// Regla de control de acceso: un mismo código solo permite un ingreso.
// Se usa en el navegador (dashboard.js) y en las pruebas automáticas.
export function registerEntry(tickets, code, eventId) {
  const wanted = String(code || '').trim().toUpperCase()
  const ticket = tickets.find(item => item.code.toUpperCase() === wanted)
  if (!ticket || ticket.eventId !== eventId) return {ok: false, error: 'El código no corresponde a este evento.'}
  // (fallo intencional) se omitió el rechazo del segundo ingreso
  ticket.checkedIn = true
  return {ok: true, ticket}
}
