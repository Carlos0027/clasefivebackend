const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Jugador",
  tableName: "jugador",
  columns: {
    id: { type: Number, primary: true, generated: true },
    nombre: { type: String, length: 150, nullable: false },
    posicion: { type: String, length: 50, nullable: true },
    numero: { type: Number, nullable: true }
  },
  relations: {
    equipo: {
      type: "many-to-one",
      target: "Equipo",
      joinColumn: { name: "equipoId" },
      onDelete: "SET NULL",
      onUpdate: "CASCADE"
    }
  }
});
