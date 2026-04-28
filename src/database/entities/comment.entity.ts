import { IsNotEmpty } from "class-validator";
import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import { Issue } from "./issue.entity";
import { UserWorkspace } from "./user-workspace.entity";

@Entity()
export class Comment {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "text" })
    @IsNotEmpty()
    body!: string;

    @CreateDateColumn({ type: "timestamptz", name: "created_date" })
    createdDate!: Date;

    @UpdateDateColumn({ type: "timestamptz", name: "updated_date" })
    updatedDate!: Date;

    @Index()
    @Column({ type: "uuid" })
    issueId!: string;

    @ManyToOne(() => Issue, (issue) => issue.comments, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "issueId" })
    issue!: Issue;

    @Index()
    @Column({ type: "uuid", nullable: true })
    userWorkspaceId?: string | null;

    @ManyToOne(() => UserWorkspace, (uw) => uw.comments, {
        onDelete: "SET NULL",
        nullable: true,
    })
    @JoinColumn({ name: "userWorkspaceId" })
    author?: UserWorkspace | null;
}
