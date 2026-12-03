/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('personas', (t) => {
    t.increments('id').primary()
    t.string('dni', 8).notNullable().unique()
    t.string('apellidos', 100).notNullable()
    t.string('nombres', 100).notNullable()
    t.enum('genero', ['M', 'F', 'Otro']).notNullable()
    t.date('fecha_nacimiento').notNullable()
    t.enum('tipo_contrato', ['directo', 'tercero']).notNullable()
    t.timestamps(true, true)
  })
}

// unsigned : entero sin signo, es decir, mayor a 0
// onDelete : comportamiento cuando se trate de eliminar el registro padre

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('personas')
}
