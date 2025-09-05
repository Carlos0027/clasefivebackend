const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Equipo",         // nombre lógico en TypeORM
  tableName: "equipo",    // nombre real de la tabla en la BD
  columns: {
    id: { 
      type: Number, 
      primary: true, 
      generated: true     // autoincremental
    },
    nombre: { 
      type: String, 
      length: 100, 
      nullable: false     // campo obligatorio
    },
  },
});
