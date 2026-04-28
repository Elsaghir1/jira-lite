import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1777402307546 implements MigrationInterface {
    name = 'InitialMigration1777402307546'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tag" DROP CONSTRAINT "FK_e71455beea08f2ae4ec2ce1dd1b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_e71455beea08f2ae4ec2ce1dd1"`);
        await queryRunner.query(`ALTER TABLE "tag" RENAME COLUMN "userWorkspaceId" TO "workspaceId"`);
        await queryRunner.query(`ALTER TABLE "project" ADD "prefix" character varying(10) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "project" ADD "keyCounter" bigint NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "issue" ADD "key" character varying(30) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "issue" ADD CONSTRAINT "UQ_ef001085ba552c7823e918b9f26" UNIQUE ("key")`);
        await queryRunner.query(`CREATE INDEX "IDX_8516872e5b1ff7d97b6245f6ef" ON "tag" ("workspaceId") `);
        await queryRunner.query(`ALTER TABLE "project" ADD CONSTRAINT "UQ_project_prefix_per_workspace" UNIQUE ("workspaceId", "prefix")`);
        await queryRunner.query(`ALTER TABLE "tag" ADD CONSTRAINT "FK_8516872e5b1ff7d97b6245f6ef6" FOREIGN KEY ("workspaceId") REFERENCES "workspace"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tag" DROP CONSTRAINT "FK_8516872e5b1ff7d97b6245f6ef6"`);
        await queryRunner.query(`ALTER TABLE "project" DROP CONSTRAINT "UQ_project_prefix_per_workspace"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_8516872e5b1ff7d97b6245f6ef"`);
        await queryRunner.query(`ALTER TABLE "issue" DROP CONSTRAINT "UQ_ef001085ba552c7823e918b9f26"`);
        await queryRunner.query(`ALTER TABLE "issue" DROP COLUMN "key"`);
        await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "keyCounter"`);
        await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "prefix"`);
        await queryRunner.query(`ALTER TABLE "tag" RENAME COLUMN "workspaceId" TO "userWorkspaceId"`);
        await queryRunner.query(`CREATE INDEX "IDX_e71455beea08f2ae4ec2ce1dd1" ON "tag" ("userWorkspaceId") `);
        await queryRunner.query(`ALTER TABLE "tag" ADD CONSTRAINT "FK_e71455beea08f2ae4ec2ce1dd1b" FOREIGN KEY ("userWorkspaceId") REFERENCES "user_workspace"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
