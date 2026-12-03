/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  await knex('votos').del()
  await knex('personas').del()

  await knex('personas').insert([
    { dni: '71234501', apellidos: 'Gómez Pérez', nombres: 'Carlos Alberto', genero: 'M', fecha_nacimiento: '1990-05-12', tipo_contrato: 'directo' },
    { dni: '71234502', apellidos: 'Rodríguez Silva', nombres: 'Ana María', genero: 'F', fecha_nacimiento: '1994-08-22', tipo_contrato: 'tercero' },
    { dni: '71234503', apellidos: 'López Mendoza', nombres: 'Luis Enrique', genero: 'M', fecha_nacimiento: '1988-11-03', tipo_contrato: 'directo' },
    { dni: '71234504', apellidos: 'Torres Quispe', nombres: 'Sofía Lucía', genero: 'F', fecha_nacimiento: '1996-02-15', tipo_contrato: 'tercero' },
    { dni: '71234505', apellidos: 'Vargas Castro', nombres: 'Jorge Eduardo', genero: 'M', fecha_nacimiento: '1992-07-19', tipo_contrato: 'directo' },
    { dni: '71234506', apellidos: 'Fernández Morales', nombres: 'Valeria Beatriz', genero: 'F', fecha_nacimiento: '1995-10-30', tipo_contrato: 'tercero' },
    { dni: '71234507', apellidos: 'Espinoza Ramos', nombres: 'Miguel Ángel', genero: 'M', fecha_nacimiento: '1989-04-05', tipo_contrato: 'directo' },
    { dni: '71234508', apellidos: 'Castillo Vega', nombres: 'Diana Carolina', genero: 'F', fecha_nacimiento: '1997-12-11', tipo_contrato: 'directo' },
    { dni: '71234509', apellidos: 'Mendoza Flores', nombres: 'Fernando José', genero: 'M', fecha_nacimiento: '1991-09-18', tipo_contrato: 'tercero' },
    { dni: '71234510', apellidos: 'Rojas Paredes', nombres: 'Camila Andrea', genero: 'F', fecha_nacimiento: '1993-03-27', tipo_contrato: 'directo' },
    { dni: '71234511', apellidos: 'Sánchez Rivas', nombres: 'Ricardo David', genero: 'M', fecha_nacimiento: '1987-01-14', tipo_contrato: 'tercero' },
    { dni: '71234512', apellidos: 'Díaz Guerrero', nombres: 'Gabriela Patricia', genero: 'F', fecha_nacimiento: '1998-06-08', tipo_contrato: 'directo' },
    { dni: '71234513', apellidos: 'Cruz Palacios', nombres: 'Héctor Manuel', genero: 'M', fecha_nacimiento: '1990-10-20', tipo_contrato: 'tercero' },
    { dni: '71234514', apellidos: 'Reyes Benítez', nombres: 'Natalia Isabel', genero: 'F', fecha_nacimiento: '1996-05-04', tipo_contrato: 'directo' },
    { dni: '71234515', apellidos: 'Morales Alva', nombres: 'Kevin Steve', genero: 'M', fecha_nacimiento: '1994-11-29', tipo_contrato: 'directo' },
    { dni: '71234516', apellidos: 'Pineda Ríos', nombres: 'Daniela Fernanda', genero: 'F', fecha_nacimiento: '1992-04-16', tipo_contrato: 'tercero' },
    { dni: '71234517', apellidos: 'Alvarado Soto', nombres: 'Oscar Iván', genero: 'M', fecha_nacimiento: '1986-08-09', tipo_contrato: 'directo' },
    { dni: '71234518', apellidos: 'Navarro Medina', nombres: 'Claudia Ximena', genero: 'F', fecha_nacimiento: '1999-02-01', tipo_contrato: 'tercero' },
    { dni: '71234519', apellidos: 'Cabrera Romero', nombres: 'Raúl Gonzalo', genero: 'M', fecha_nacimiento: '1991-07-25', tipo_contrato: 'directo' },
    { dni: '71234520', apellidos: 'Paredes Núñez', nombres: 'Elena Beatriz', genero: 'F', fecha_nacimiento: '1995-12-14', tipo_contrato: 'tercero' },
    { dni: '71234521', apellidos: 'Salazar Fuentes', nombres: 'Andrés Felipe', genero: 'M', fecha_nacimiento: '1988-03-31', tipo_contrato: 'directo' },
    { dni: '71234522', apellidos: 'Chávez Delgado', nombres: 'Vanessa Paola', genero: 'F', fecha_nacimiento: '1997-09-07', tipo_contrato: 'directo' },
    { dni: '71234523', apellidos: 'Velasco Ortiz', nombres: 'Gabriel Alejandro', genero: 'M', fecha_nacimiento: '1993-06-18', tipo_contrato: 'tercero' },
    { dni: '71234524', apellidos: 'Guerrero Bravo', nombres: 'Mónica Rocío', genero: 'F', fecha_nacimiento: '1990-01-22', tipo_contrato: 'directo' },
    { dni: '71234525', apellidos: 'Acosta Meza', nombres: 'Diego Mauricio', genero: 'M', fecha_nacimiento: '1996-10-10', tipo_contrato: 'tercero' },
    { dni: '71234526', apellidos: 'Campos Villalobos', nombres: 'Lucía Fernanda', genero: 'F', fecha_nacimiento: '1994-05-03', tipo_contrato: 'directo' },
    { dni: '71234527', apellidos: 'Soto Huamán', nombres: 'Julio César', genero: 'M', fecha_nacimiento: '1987-11-28', tipo_contrato: 'tercero' },
    { dni: '71234528', apellidos: 'Cárdenas Meléndez', nombres: 'Patricia Pilar', genero: 'F', fecha_nacimiento: '1998-08-14', tipo_contrato: 'directo' },
    { dni: '71234529', apellidos: 'Huamán Zúñiga', nombres: 'Víctor Hugo', genero: 'M', fecha_nacimiento: '1992-03-09', tipo_contrato: 'directo' },
    { dni: '71234530', apellidos: 'Valenzuela Bravo', nombres: 'Rosa Angélica', genero: 'F', fecha_nacimiento: '1995-07-21', tipo_contrato: 'tercero' }
  ])
}