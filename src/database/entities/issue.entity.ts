import { IsNotEmpty, IsOptional, Length } from "class-validator";
import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
    OneToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import { Project } from "./project.entity";
import { User } from "./user.entity";
import { IssueType } from "./issue-type.entity";
import { Status } from "./status.entity";
import { Priority } from "./priority.entity";
import { Comment } from "./comment.entity";
import { IssueTag } from "./issue-tag.entity";
import { SprintIssue } from "./sprint-issue.entity";
import { IssueLink } from "./issue-link.entity";

@Entity()
export class Issue {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 30, unique: true })
    key!: string;

    @Column({ length: 200 })
    @Length(2, 200)
    @IsNotEmpty()
    title!: string;

    @Column({ type: "text", nullable: true })
    @IsOptional()
    description?: string | null;

    @Column({ type: "timestamptz", nullable: true })
    @IsOptional()
    deadline?: Date | null;

    @CreateDateColumn({ type: "timestamptz", name: "created_date" })
    createdDate!: Date;

    @UpdateDateColumn({ type: "timestamptz", name: "updated_date" })
    updatedDate!: Date;

    @Index()
    @Column({ type: "uuid" })
    projectId!: string;

    @ManyToOne(() => Project, (project) => project.issues, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "projectId" })
    project!: Project;

    @Index()
    @Column({ type: "uuid", nullable: true })
    reporterId?: string | null;

    @OneToOne(() => User, (user) => user.reportedIssues, {
        onDelete: "SET NULL",
        nullable: true,
    })
    @JoinColumn({ name: "reporterId" })
    reporter?: User | null;

    @Index()
    @Column({ type: "uuid", nullable: true })
    assigneeId?: string | null;

    @OneToOne(() => User, (user) => user.assignedIssues, {
        onDelete: "SET NULL",
        nullable: true,
    })
    @JoinColumn({ name: "assigneeId" })
    assignee?: User | null;

    @Index()
    @Column({ type: "uuid" })
    typeId!: string;

    @ManyToOne(() => IssueType, (type) => type.issues, {
        onDelete: "RESTRICT",
        nullable: false,
    })
    @JoinColumn({ name: "typeId" })
    type!: IssueType;

    @Index()
    @Column({ type: "uuid" })
    statusId!: string;

    @ManyToOne(() => Status, (status) => status.issues, {
        onDelete: "RESTRICT",
        nullable: false,
    })
    @JoinColumn({ name: "statusId" })
    status!: Status;

    @Index()
    @Column({ type: "uuid" })
    priorityId!: string;

    @ManyToOne(() => Priority, (priority) => priority.issues, {
        onDelete: "RESTRICT",
        nullable: false,
    })
    @JoinColumn({ name: "priorityId" })
    priority!: Priority;

    @OneToMany(() => Comment, (comment) => comment.issue, { cascade: true })
    comments!: Comment[];

    @OneToMany(() => IssueTag, (it) => it.issue, { cascade: true })
    issueTags!: IssueTag[];

    @OneToMany(() => SprintIssue, (si) => si.issue, { cascade: true })
    sprintIssues!: SprintIssue[];

    @OneToMany(() => IssueLink, (link) => link.source, { cascade: true })
    sourceLinks!: IssueLink[];

    @OneToMany(() => IssueLink, (link) => link.target, { cascade: true })
    targetLinks!: IssueLink[];
}
