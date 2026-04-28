import { IsNotEmpty, IsOptional, Length } from "class-validator";
import {
    Check,
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import { Workspace } from "./workspace.entity";
import { SprintIssue } from "./sprint-issue.entity";

@Entity()
@Check("CHK_sprint_date_range", '"endDate" IS NULL OR "startDate" IS NULL OR "endDate" >= "startDate"')
export class Sprint {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 120 })
    @Length(2, 120)
    @IsNotEmpty()
    name!: string;

    @Column({ type: "text", nullable: true })
    @IsOptional()
    description?: string | null;

    @Column({ type: "date", nullable: true })
    @IsOptional()
    startDate?: Date | null;

    @Column({ type: "date", nullable: true })
    @IsOptional()
    endDate?: Date | null;

    @Index()
    @Column({ type: "uuid" })
    workspaceId!: string;

    @ManyToOne(() => Workspace, (workspace) => workspace.sprints, {
        onDelete: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: "workspaceId" })
    workspace!: Workspace;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt!: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updatedAt!: Date;

    @OneToMany(() => SprintIssue, (si) => si.sprint, { cascade: true })
    sprintIssues!: SprintIssue[];
}
