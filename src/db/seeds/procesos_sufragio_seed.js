/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  await knex('votos').del()
  await knex('propuestas').del()
  await knex('candidatos').del()
  await knex('procesos_sufragio').del()

  await knex('procesos_sufragio').insert([
    {
      id: 1,
      objetivo: 'Elección del Comité de Seguridad y Salud en el Trabajo',
      periodo: '2026-II',
      fecha_eleccion: '2026-12-03',
      hora_inicio: '00:00:00',
      hora_fin: '23:59:59'
    },
    {
      id: 2,
      objetivo: 'Elección de Representantes del Comité de Bienestar Laboral',
      periodo: '2027-I',
      fecha_eleccion: '2027-01-15',
      hora_inicio: '08:00:00',
      hora_fin: '17:00:00'
    },
    {
      id: 3,
      objetivo: 'Elección de Delegados de Deportes y Cultura',
      periodo: '2027-II',
      fecha_eleccion: '2027-07-10',
      hora_inicio: '09:00:00',
      hora_fin: '16:00:00'
    }
  ])
}