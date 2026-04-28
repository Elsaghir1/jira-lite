import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";
import { Project } from "./project.entity";
import { UserWorkspace } from "./user-workspace.entity";
import { UserRole } from "../Const/enums";

@Entity()
@Unique("UQ_project_member", ["projectId", "userWorkspaceId"])
export class ProjectMember {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "uuid" })
    projectId!: string;

    @ManyToOne(() => Project, (project) => project.members, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "projectId" })
    project!: Project;

    @Index()
    @Column({ type: "uuid" })
    userWorkspaceId!: string;

    @ManyToOne(() => UserWorkspace, (uw) => uw.projectMemberships, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "userWorkspaceId" })
    userWorkspace!: UserWorkspace;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt!: Date;

    @Column({ type: "enum", enum: UserRole, default: UserRole.USER })
    role!: UserRole;
}
