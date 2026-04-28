import { IsNotEmpty, IsOptional, Length, Matches } from "class-validator";
import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    Unique,
    UpdateDateColumn,
} from "typeorm";
import { Workspace } from "./workspace.entity";
import { ProjectMember } from "./project-member.entity";
import { Issue } from "./issue.entity";

@Entity()
@Unique("UQ_project_name_per_workspace", ["workspaceId", "name"])
@Unique("UQ_project_prefix_per_workspace", ["workspaceId", "prefix"])
export class Project {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 120 })
    @Length(2, 120)
    @IsNotEmpty()
    name!: string;

    @Column({ length: 10 })
    @Length(2, 10)
    @Matches(/^[A-Z][A-Z0-9]*$/, {
        message: "prefix must be uppercase letters/digits and start with a letter",
    })
    prefix!: string;

    @Column({ type: "bigint", default: 0 })
    keyCounter!: string;

    @Column({ type: "text", nullable: true })
    @IsOptional()
    description?: string | null;

    @Index()
    @Column({ type: "uuid" })
    workspaceId!: string;

    @ManyToOne(() => Workspace, (workspace) => workspace.projects, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "workspaceId" })
    workspace!: Workspace;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt!: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updatedAt!: Date;

    @OneToMany(() => ProjectMember, (pm) => pm.project, { cascade: true })
    members!: ProjectMember[];

    @OneToMany(() => Issue, (issue) => issue.project, { cascade: true })
    issues!: Issue[];
}
