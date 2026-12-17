import {test} from 'node:test'
import assert from 'node:assert/strict'
import {registerEntry, attendanceRate} from './checkin.js'

const tickets = () => [
  {id: 't1', eventId: 'e1', name: 'Invitado Ficticio', code: 'PASE-PRUEBA1', checkedIn: false},
  {id: 't2', eventId: 'e2', name: 'Equipo Demo', code: 'PASE-PRUEBA2', checkedIn: false}
]

test('Un mismo código QR no permite dos ingresos', () => {
  const list = tickets()
  const first = registerEntry(list, 'PASE-PRUEBA1', 'e1')
  assert.equal(first.ok, true)
  assert.equal(list[0].checkedIn, true)
  const second = registerEntry(list, 'pase-prueba1', 'e1')
  assert.equal(second.ok, false)
  assert.match(second.error, /segundo ingreso/)
})

test('Un código de otro evento o inexistente se rechaza', () => {
  const list = tickets()
  assert.equal(registerEntry(list, 'PASE-PRUEBA2', 'e1').ok, false)
  assert.equal(registerEntry(list, 'NO-EXISTE', 'e1').ok, false)
  assert.equal(list[1].checkedIn, false)
})

test('La asistencia se calcula sobre las entradas emitidas', () => {
  const list = tickets()
  assert.equal(attendanceRate([]), 0)
  assert.equal(attendanceRate(list), 0)
  registerEntry(list, 'PASE-PRUEBA1', 'e1')
  assert.equal(attendanceRate(list), 50)
})
