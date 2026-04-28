import {
    Check,
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";
import { Issue } from "./issue.entity";
import { LinkType } from "./link-type.entity";

@Entity()
@Unique("UQ_issue_link", ["sourceId", "targetId", "linkTypeId"])
@Check("CHK_issue_link_no_self", '"sourceId" <> "targetId"')
export class IssueLink {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "uuid" })
    sourceId!: string;

    @ManyToOne(() => Issue, (issue) => issue.sourceLinks, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "sourceId" })
    source!: Issue;

    @Index()
    @Column({ type: "uuid" })
    targetId!: string;

    @ManyToOne(() => Issue, (issue) => issue.targetLinks, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "targetId" })
    target!: Issue;

    @Index()
    @Column({ type: "uuid" })
    linkTypeId!: string;

    @ManyToOne(() => LinkType, (lt) => lt.issueLinks, {
        onDelete: "RESTRICT",
        nullable: false,
    })
    @JoinColumn({ name: "linkTypeId" })
    linkType!: LinkType;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt!: Date;
}
