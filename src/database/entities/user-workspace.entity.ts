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
import { User } from "./user.entity";
import { Workspace } from "./workspace.entity";
import { ProjectMember } from "./project-member.entity";
import { Comment } from "./comment.entity";
import { UserRole } from "../Const/enums";



@Entity()
@Unique("UQ_user_workspace", ["userId", "workspaceId"])
export class UserWorkspace {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "uuid" })
    userId!: string;

    @ManyToOne(() => User, (user) => user.userWorkspaces, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "userId" })
    user!: User;

    @Index()
    @Column({ type: "uuid" })
    workspaceId!: string;

    @ManyToOne(() => Workspace, (workspace) => workspace.userWorkspaces, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "workspaceId" })
    workspace!: Workspace;

    @Column({ type: "enum", enum: UserRole, default: UserRole.USER })
    role!: UserRole;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt!: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updatedAt!: Date;

    @OneToMany(() => ProjectMember, (pm) => pm.userWorkspace, { cascade: true })
    projectMemberships!: ProjectMember[];

    @OneToMany(() => Comment, (comment) => comment.author)
    comments!: Comment[];
}
