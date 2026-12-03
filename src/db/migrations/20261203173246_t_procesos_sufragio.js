/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('procesos_sufragio', (t) => {
    t.increments('id').primary()
    t.timestamp('fecha_creacion').defaultTo(knex.fn.now())
    t.text('objetivo').notNullable()
    t.string('periodo', 50).notNullable()
    t.date('fecha_eleccion').notNullable()
    t.time('hora_inicio').notNullable()
    t.time('hora_fin').notNullable()
    t.timestamps(true, true)
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('procesos_sufragio')
}