/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('votos', (t) => {
    t.increments('id').primary()
    t.integer('proceso_id').unsigned().notNullable().references('id').inTable('procesos_sufragio').onDelete('RESTRICT')
    t.integer('persona_id').unsigned().notNullable().references('id').inTable('personas').onDelete('RESTRICT')
    t.integer('candidato_id').unsigned().notNullable().references('id').inTable('candidatos').onDelete('RESTRICT')
    t.timestamp('fecha_voto').defaultTo(knex.fn.now())
    t.timestamps(true, true)

    // Candado único: una persona solo vota 1 vez por proceso
    t.unique(['proceso_id', 'persona_id'])
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('votos')
}