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
import { Sprint } from "./sprint.entity";
import { Issue } from "./issue.entity";

@Entity()
@Unique("UQ_sprint_issue", ["sprintId", "issueId"])
export class SprintIssue {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "uuid" })
    sprintId!: string;

    @ManyToOne(() => Sprint, (sprint) => sprint.sprintIssues, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "sprintId" })
    sprint!: Sprint;

    @Index()
    @Column({ type: "uuid" })
    issueId!: string;

    @ManyToOne(() => Issue, (issue) => issue.sprintIssues, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "issueId" })
    issue!: Issue;

    @CreateDateColumn({ type: "timestamptz" })
    addedAt!: Date;
}
