const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Campeonato",
  tableName: "campeonato",
  columns: {
    id: { type: Number, primary: true, generated: true },
    nombre: { type: String, length: 150, nullable: false },
    temporada: { type: String, length: 50, nullable: true } // ejemplo: "2024/2025"
  },
  relations: {
    partidos: {
      type: "one-to-many",
      target: "Partido",
      inverseSide: "campeonato"
    }
  }
});
