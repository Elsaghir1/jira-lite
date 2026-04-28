import { IsNotEmpty, Length } from "class-validator";
import {
    Column,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";
import { Workspace } from "./workspace.entity";
import { IssueTag } from "./issue-tag.entity";

@Entity()
@Unique("UQ_tag_name_per_workspace", ["workspaceId", "name"])
export class Tag {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 50 })
    @Length(1, 50)
    @IsNotEmpty()
    name!: string;

    @Index()
    @Column({ type: "uuid" })
    workspaceId!: string;

    @ManyToOne(() => Workspace, (workspace) => workspace.tags, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "workspaceId" })
    workspace!: Workspace;

    @OneToMany(() => IssueTag, (it) => it.tag, { cascade: true })
    issueTags!: IssueTag[];
}
