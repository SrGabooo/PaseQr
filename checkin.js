// Regla de control de acceso: un mismo código solo permite un ingreso.
// Se usa en el navegador (dashboard.js) y en las pruebas automáticas.
export function registerEntry(tickets, code, eventId) {
  const wanted = String(code || '').trim().toUpperCase()
  const ticket = tickets.find(item => item.code.toUpperCase() === wanted)
  if (!ticket || ticket.eventId !== eventId) return {ok: false, error: 'El código no corresponde a este evento.'}
  if (ticket.checkedIn) return {ok: false, error: 'Esta entrada ya se utilizó. Se rechazó el segundo ingreso.'}
  ticket.checkedIn = true
  return {ok: true, ticket}
}

// Porcentaje de asistencia: entradas con ingreso registrado sobre entradas emitidas.
export function attendanceRate(tickets) {
  if (!tickets.length) return 0
  return Math.round(100 * tickets.filter(t => t.checkedIn).length / tickets.length)
}
