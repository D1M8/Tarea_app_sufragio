/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  await knex('propuestas').del()
  await knex('candidatos').del()

  await knex('candidatos').insert([
    { id: 1, proceso_id: 1, nombre_equipo: 'Lista 1 - Seguridad Activa', slogan: 'Prevención real cada día' },
    { id: 2, proceso_id: 1, nombre_equipo: 'Lista 2 - Voz del Trabajador', slogan: 'Representación clara y cercana' },
    { id: 3, proceso_id: 1, nombre_equipo: 'Lista 3 - Cultura Javal', slogan: 'Cuidarnos es tarea de todos' }
  ])
}