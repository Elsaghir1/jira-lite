import {
    Column,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";
import { Issue } from "./issue.entity";
import { Tag } from "./tag.entity";

@Entity()
@Unique("UQ_issue_tag", ["issueId", "tagId"])
export class IssueTag {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "uuid" })
    issueId!: string;

    @ManyToOne(() => Issue, (issue) => issue.issueTags, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "issueId" })
    issue!: Issue;

    @Index()
    @Column({ type: "uuid" })
    tagId!: string;

    @ManyToOne(() => Tag, (tag) => tag.issueTags, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "tagId" })
    tag!: Tag;
}
