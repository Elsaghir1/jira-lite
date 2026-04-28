import { IsNotEmpty, IsOptional, Length } from "class-validator";
import {
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import { UserWorkspace } from "./user-workspace.entity";
import { Project } from "./project.entity";
import { IssueType } from "./issue-type.entity";
import { Sprint } from "./sprint.entity";
import { Tag } from "./tag.entity";

@Entity()
export class Workspace {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 100 })
    @Length(2, 100)
    @IsNotEmpty()
    name!: string;

    @Column({ type: "text", nullable: true })
    @IsOptional()
    description?: string | null;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt!: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updatedAt!: Date;

    @OneToMany(() => UserWorkspace, (uw) => uw.workspace, { cascade: true })
    userWorkspaces!: UserWorkspace[];

    @OneToMany(() => Project, (project) => project.workspace, { cascade: true })
    projects!: Project[];

    @OneToMany(() => IssueType, (type) => type.workspace, { cascade: true })
    issueTypes!: IssueType[];

    @OneToMany(() => Sprint, (sprint) => sprint.workspace, { cascade: true })
    sprints!: Sprint[];

    @OneToMany(() => Tag, (tag) => tag.workspace, { cascade: true })
    tags!: Tag[];
}
