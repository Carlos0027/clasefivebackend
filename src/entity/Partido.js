const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Partido",
  tableName: "partido",
  columns: {
    id: { type: Number, primary: true, generated: true },
    fecha: { type: "datetime", nullable: false },
    golesLocal: { type: Number, nullable: true, default: 0 },
    golesVisitante: { type: Number, nullable: true, default: 0 },
    estado: { type: String, length: 20, nullable: false, default: "pendiente" }
  },
  relations: {
    campeonato: {
      type: "many-to-one",
      target: "Campeonato",
      joinColumn: { name: "campeonatoId" },
      onDelete: "CASCADE",  
      onUpdate: "CASCADE"
    },
    equipoLocal: {
      type: "many-to-one",
      target: "Equipo",
      joinColumn: { name: "equipoLocalId" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    },
    equipoVisitante: {
      type: "many-to-one",
      target: "Equipo",
      joinColumn: { name: "equipoVisitanteId" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    }
  }
});
