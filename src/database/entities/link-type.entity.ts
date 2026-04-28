import { IsNotEmpty, Length } from "class-validator";
import {
    Column,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
} from "typeorm";
import { IssueLink } from "./issue-link.entity";

@Entity()
export class LinkType {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 50, unique: true })
    @Length(1, 50)
    @IsNotEmpty()
    forwardLabel!: string;

    @Column({ length: 50 })
    @Length(1, 50)
    @IsNotEmpty()
    backwardLabel!: string;

    @OneToMany(() => IssueLink, (link) => link.linkType)
    issueLinks!: IssueLink[];
}
