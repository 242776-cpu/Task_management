"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ActivityLogsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityLogsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
let ActivityLogsService = ActivityLogsService_1 = class ActivityLogsService {
    auditRepo;
    logger = new common_1.Logger(ActivityLogsService_1.name);
    constructor(auditRepo) {
        this.auditRepo = auditRepo;
    }
    async record(input) {
        try {
            await this.auditRepo.save(this.auditRepo.create({
                actorId: input.actorId ?? null,
                actorEmail: input.actorEmail ?? null,
                actorRole: input.actorRole ?? null,
                action: input.action,
                resource: input.resource,
                resourceId: input.resourceId ?? null,
                details: input.details ?? null,
                ipAddress: input.ipAddress ?? null,
            }));
        }
        catch (error) {
            // Logging must not make login/task workflows unavailable when the audit
            // migration has not yet been applied. Apply the migration to enable it.
            this.logger.error('Could not persist audit event. Run database migrations.', error instanceof Error ? error.stack : undefined);
        }
    }
    async findRecent(page = 1, limit = 50) {
        const safePage = Math.max(1, Number(page) || 1);
        const safeLimit = Math.min(100, Math.max(1, Number(limit) || 50));
        const [items, total] = await this.auditRepo.findAndCount({
            order: { createdAt: 'DESC' },
            skip: (safePage - 1) * safeLimit,
            take: safeLimit,
        });
        return { data: items, pagination: { page: safePage, limit: safeLimit, total, pages: Math.ceil(total / safeLimit) } };
    }
};
exports.ActivityLogsService = ActivityLogsService;
exports.ActivityLogsService = ActivityLogsService = ActivityLogsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.AuditLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ActivityLogsService);
