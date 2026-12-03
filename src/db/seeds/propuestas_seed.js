/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  await knex('propuestas').del()

  await knex('propuestas').insert([
    { candidato_id: 1, descripcion: 'Inspecciones mensuales de seguridad en todas las áreas' },
    { candidato_id: 1, descripcion: 'Actualización de protocolos de evacuación y emergencia' },
    { candidato_id: 1, descripcion: 'Entrega oportuna de EPP renovados' },

    { candidato_id: 2, descripcion: 'Canal directo de reportes anónimos de riesgos laborales' },
    { candidato_id: 2, descripcion: 'Charlas trimestrales de ergonomía y salud ocupacional' },
    { candidato_id: 2, descripcion: 'Seguimiento público a acuerdos del comité' },

    { candidato_id: 3, descripcion: 'Pausas activas guiadas en turnos operativos' },
    { candidato_id: 3, descripcion: 'Campañas de salud preventiva y vacunación' },
    { candidato_id: 3, descripcion: 'Capacitación práctica en primeros auxilios' }
  ])
}