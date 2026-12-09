"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateAuditLogTable1796763000000 = void 0;
class CreateAuditLogTable1796763000000 {
    name = 'CreateAuditLogTable1796763000000';
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "AuditLog" (
        "id" text PRIMARY KEY,
        "actorId" text NULL,
        "actorEmail" text NULL,
        "actorRole" text NULL,
        "action" text NOT NULL,
        "resource" text NOT NULL,
        "resourceId" text NULL,
        "details" text NULL,
        "ipAddress" text NULL,
        "createdAt" timestamp NOT NULL DEFAULT now()
      )
    `);
        await queryRunner.query('CREATE INDEX IF NOT EXISTS "AuditLog_createdAt_idx" ON "AuditLog" ("createdAt")');
        await queryRunner.query('CREATE INDEX IF NOT EXISTS "AuditLog_actorId_idx" ON "AuditLog" ("actorId")');
        await queryRunner.query('CREATE INDEX IF NOT EXISTS "AuditLog_resource_idx" ON "AuditLog" ("resource", "resourceId")');
    }
    async down(queryRunner) {
        await queryRunner.query('DROP TABLE IF EXISTS "AuditLog"');
    }
}
exports.CreateAuditLogTable1796763000000 = CreateAuditLogTable1796763000000;
