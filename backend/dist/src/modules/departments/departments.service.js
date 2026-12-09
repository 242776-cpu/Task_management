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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepartmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
const enums_1 = require("../../database/enums");
let DepartmentsService = class DepartmentsService {
    deptRepo;
    userRepo;
    dataSource;
    constructor(deptRepo, userRepo, dataSource) {
        this.deptRepo = deptRepo;
        this.userRepo = userRepo;
        this.dataSource = dataSource;
    }
    async findAll(currentUser) {
        const qb = this.deptRepo
            .createQueryBuilder('dept')
            .leftJoinAndSelect('dept.heads', 'heads')
            .orderBy('dept.name', 'ASC');
        if (currentUser?.role === enums_1.Role.DEPARTMENT_HEAD) {
            qb.innerJoin('dept.heads', 'filterHead', 'filterHead.id = :headId', {
                headId: currentUser.id,
            });
        }
        const departments = await qb.getMany();
        const deptIds = departments.map((d) => d.id);
        const userCountMap = new Map();
        const taskCountMap = new Map();
        if (deptIds.length > 0) {
            const [userCounts, taskCounts] = await Promise.all([
                this.dataSource
                    .getRepository(entities_1.User)
                    .createQueryBuilder('u')
                    .select('u.departmentId', 'deptId')
                    .addSelect('COUNT(u.id)', 'cnt')
                    .where('u.departmentId IN (:...deptIds)', { deptIds })
                    .groupBy('u.departmentId')
                    .getRawMany(),
                this.dataSource
                    .getRepository(entities_1.Task)
                    .createQueryBuilder('t')
                    .select('t.assignedDepartmentId', 'deptId')
                    .addSelect('COUNT(t.id)', 'cnt')
                    .where('t.assignedDepartmentId IN (:...deptIds)', { deptIds })
                    .groupBy('t.assignedDepartmentId')
                    .getRawMany(),
            ]);
            for (const row of userCounts)
                userCountMap.set(row.deptId, Number(row.cnt));
            for (const row of taskCounts)
                taskCountMap.set(row.deptId, Number(row.cnt));
        }
        return {
            data: departments.map((dept) => ({
                id: dept.id,
                name: dept.name,
                iconUrl: dept.iconUrl,
                heads: (dept.heads || []).map((h) => ({ id: h.id, name: h.name, email: h.email })),
                _count: {
                    users: userCountMap.get(dept.id) ?? 0,
                    assignedTasks: taskCountMap.get(dept.id) ?? 0,
                },
            })),
        };
    }
    async getUsers(departmentId) {
        const users = await this.userRepo
            .createQueryBuilder('user')
            .leftJoin('user.headedDepartments', 'headedDept')
            .select(['user.id', 'user.name', 'user.email', 'user.role'])
            .where('user.departmentId = :departmentId OR headedDept.id = :departmentId', { departmentId })
            .orderBy('user.name', 'ASC')
            .getMany();
        return { data: users };
    }
    async create(dto) {
        const name = dto.name.trim();
        const existing = await this.deptRepo.findOne({ where: { name } });
        if (existing) {
            throw new common_1.ConflictException('Department already exists');
        }
        const dept = this.deptRepo.create({
            name,
            iconUrl: dto.iconUrl?.trim() || null,
        });
        const saved = await this.deptRepo.save(dept);
        return {
            data: {
                id: saved.id,
                name: saved.name,
                iconUrl: saved.iconUrl,
                heads: [],
                _count: { users: 0, assignedTasks: 0 },
            },
        };
    }
    async remove(id) {
        await this.dataSource.transaction(async (manager) => {
            const txUserRepo = manager.getRepository(entities_1.User);
            const txTaskRepo = manager.getRepository(entities_1.Task);
            const txDeptRepo = manager.getRepository(entities_1.Department);
            const dept = await txDeptRepo.findOne({ where: { id } });
            if (!dept) {
                throw new common_1.NotFoundException('Department not found');
            }
            await txUserRepo.update({ departmentId: id }, { departmentId: null });
            await txTaskRepo.update({ assignedDepartmentId: id }, { assignedDepartmentId: null });
            await txDeptRepo.delete({ id });
        });
        return { message: 'Department deleted successfully' };
    }
};
exports.DepartmentsService = DepartmentsService;
exports.DepartmentsService = DepartmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.Department)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], DepartmentsService);
