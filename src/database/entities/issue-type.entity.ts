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
import { Issue } from "./issue.entity";

@Entity()
@Unique("UQ_issue_type_name_per_workspace", ["workspaceId", "name"])
export class IssueType {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 50 })
    @Length(1, 50)
    @IsNotEmpty()
    name!: string;

    @Index()
    @Column({ type: "uuid" })
    workspaceId!: string;

    @ManyToOne(() => Workspace, (workspace) => workspace.issueTypes, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "workspaceId" })
    workspace!: Workspace;

    @OneToMany(() => Issue, (issue) => issue.type)
    issues!: Issue[];
}
