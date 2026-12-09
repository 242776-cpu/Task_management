"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetUpdatedAtDefaults1796762500000 = void 0;
class SetUpdatedAtDefaults1796762500000 {
    name = 'SetUpdatedAtDefaults1796762500000';
    tables = [
        'User',
        'Department',
        'Task',
        'TaskSubtask',
        'TaskComment',
        'TaskModification',
        'TaskRequirement',
        'TaskWorkLog',
        'TaskVideo',
        'TaskImage',
        'TaskDocument',
        'TaskEmployeeDescription',
    ];
    async up(queryRunner) {
        for (const table of this.tables) {
            await queryRunner.query(`ALTER TABLE "${table}" ALTER COLUMN "updatedAt" SET DEFAULT CURRENT_TIMESTAMP;`);
        }
    }
    async down(queryRunner) {
        for (const table of this.tables) {
            await queryRunner.query(`ALTER TABLE "${table}" ALTER COLUMN "updatedAt" DROP DEFAULT;`);
        }
    }
}
exports.SetUpdatedAtDefaults1796762500000 = SetUpdatedAtDefaults1796762500000;
