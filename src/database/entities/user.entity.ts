import { IsEmail, IsOptional, IsUrl, Length } from "class-validator";
import {
    BeforeInsert,
    BeforeUpdate,
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    OneToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import * as bcrypt from "bcrypt";
import { UserWorkspace } from "./user-workspace.entity";
import { Issue } from "./issue.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ length: 100 })
    @Length(2, 100)
    fullname!: string;

    @Column({ length: 150, unique: true })
    @IsEmail({}, { message: "Please provide a valid email address" })
    email!: string;

    @Column({ length: 20, unique: true })
    @Length(3, 20, { message: "Username must be between 3 and 20 characters" })
    username!: string;

    @Column({ select: false })
    password!: string;

    @Column({ type: "text", nullable: true })
    @IsOptional()
    @IsUrl()
    avatarUrl?: string | null;

    @CreateDateColumn({ type: "timestamptz" })
    createdAt!: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updatedAt!: Date;

    @OneToMany(() => UserWorkspace, (uw) => uw.user)
    userWorkspaces!: UserWorkspace[];

    @OneToOne(() => Issue, (issue) => issue.reporter)
    reportedIssues!: Issue[];

    @OneToOne(() => Issue, (issue) => issue.assignee)
    assignedIssues!: Issue;

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        if (this.password && !this.password.startsWith("$2")) {
            this.password = await bcrypt.hash(this.password, 10);
        }
    }
}
