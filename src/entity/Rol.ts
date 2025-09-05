import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Rol {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 50})
    nombre: string;

    @Column({nullable: true})
    descripcion: string;
}
