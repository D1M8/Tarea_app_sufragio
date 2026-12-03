/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('candidatos', (t) => {
    t.increments('id').primary()
    t.integer('proceso_id').unsigned().notNullable().references('id').inTable('procesos_sufragio').onDelete('CASCADE')
    t.string('nombre_equipo', 100).notNullable()
    t.text('slogan').notNullable()
    t.timestamps(true, true)
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('candidatos')
}