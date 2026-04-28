import { IsNotEmpty, Length } from "class-validator";
import {
    Column,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
} from "typeorm";
import { Issue } from "./issue.entity";

@Entity()
export class Priority {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 50, unique: true })
    @Length(1, 50)
    @IsNotEmpty()
    name!: string;

    @OneToMany(() => Issue, (issue) => issue.priority)
    issues!: Issue[];
}
