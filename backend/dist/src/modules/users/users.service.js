"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const bcrypt = __importStar(require("bcryptjs"));
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
const enums_1 = require("../../database/enums");
let UsersService = class UsersService {
    userRepo;
    dataSource;
    constructor(userRepo, dataSource) {
        this.userRepo = userRepo;
        this.dataSource = dataSource;
    }
    formatUser(user) {
        const { password: _, ...rest } = user;
        return {
            ...rest,
            headedDepartments: (user.headedDepartments || []).map((d) => ({ id: d.id, name: d.name })),
        };
    }
    async findAll(currentUser) {
        const qb = this.userRepo
            .createQueryBuilder('user')
            .leftJoinAndSelect('user.department', 'department')
            .leftJoinAndSelect('user.headedDepartments', 'headedDepartments')
            .orderBy('user.name', 'ASC');
        if (currentUser?.role === enums_1.Role.DEPARTMENT_HEAD) {
            const me = await this.userRepo.findOne({
                where: { id: currentUser.id },
                relations: { headedDepartments: true },
            });
            const ledIds = me?.headedDepartments.map((d) => d.id) || [];
            if (ledIds.length > 0) {
                qb.where('(user.id = :myId OR user.departmentId IN (:...ledIds) OR headedDepartments.id IN (:...ledIds))', { myId: currentUser.id, ledIds });
            }
            else {
                qb.where('user.id = :myId', { myId: currentUser.id });
            }
        }
        const users = await qb.getMany();
        return { data: users.map((u) => this.formatUser(u)) };
    }
    async createUser(dto) {
        const email = dto.email.trim().toLowerCase();
        const existing = await this.userRepo.findOne({ where: { email } });
        if (existing) {
            throw new common_1.ConflictException('A user with this email already exists');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const created = await this.dataSource.transaction(async (manager) => {
            const txUserRepo = manager.getRepository(entities_1.User);
            const txDeptRepo = manager.getRepository(entities_1.Department);
            const user = txUserRepo.create({
                name: dto.name.trim(),
                email,
                password: hashedPassword,
                role: dto.role,
                departmentId: dto.departmentId ?? null,
            });
            if (dto.role === enums_1.Role.DEPARTMENT_HEAD &&
                Array.isArray(dto.ledDepartmentIds) &&
                dto.ledDepartmentIds.length > 0) {
                user.headedDepartments = await txDeptRepo.findBy({ id: (0, typeorm_2.In)(dto.ledDepartmentIds) });
            }
            const saved = await txUserRepo.save(user);
            return txUserRepo.findOne({
                where: { id: saved.id },
                relations: { department: true, headedDepartments: true },
            });
        });
        if (!created) {
            throw new common_1.NotFoundException('Failed to retrieve created user');
        }
        return { data: this.formatUser(created) };
    }
    async updateUser(id, dto) {
        const existing = await this.userRepo.findOne({
            where: { id },
            relations: { headedDepartments: true },
        });
        if (!existing) {
            throw new common_1.NotFoundException('User not found');
        }
        if (dto.email && dto.email.trim().toLowerCase() !== existing.email) {
            const emailExists = await this.userRepo.findOne({
                where: { email: dto.email.trim().toLowerCase() },
            });
            if (emailExists) {
                throw new common_1.ConflictException('A user with this email already exists');
            }
        }
        const updated = await this.dataSource.transaction(async (manager) => {
            const txUserRepo = manager.getRepository(entities_1.User);
            const txDeptRepo = manager.getRepository(entities_1.Department);
            if (dto.name)
                existing.name = dto.name.trim();
            if (dto.email)
                existing.email = dto.email.trim().toLowerCase();
            if (dto.password && dto.password.trim()) {
                existing.password = await bcrypt.hash(dto.password.trim(), 10);
            }
            if (dto.role)
                existing.role = dto.role;
            if (dto.departmentId !== undefined) {
                existing.departmentId = dto.departmentId || null;
            }
            const effectiveRole = (dto.role || existing.role);
            if (effectiveRole === enums_1.Role.DEPARTMENT_HEAD && Array.isArray(dto.ledDepartmentIds)) {
                existing.headedDepartments =
                    dto.ledDepartmentIds.length > 0
                        ? await txDeptRepo.findBy({ id: (0, typeorm_2.In)(dto.ledDepartmentIds) })
                        : [];
            }
            else if (dto.role && dto.role !== enums_1.Role.DEPARTMENT_HEAD) {
                existing.headedDepartments = [];
            }
            await txUserRepo.save(existing);
            return txUserRepo.findOne({
                where: { id },
                relations: { department: true, headedDepartments: true },
            });
        });
        if (!updated) {
            throw new common_1.NotFoundException('User not found after update');
        }
        return { data: this.formatUser(updated) };
    }
    async updateProfile(userId, dto) {
        const user = await this.userRepo
            .createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.id = :id', { id: userId })
            .getOne();
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (dto.email && dto.email.trim().toLowerCase() !== user.email) {
            const existing = await this.userRepo.findOne({
                where: { email: dto.email.trim().toLowerCase() },
            });
            if (existing) {
                throw new common_1.ConflictException('This email is already in use by another user');
            }
            user.email = dto.email.trim().toLowerCase();
        }
        if (dto.newPassword) {
            if (!dto.currentPassword) {
                throw new common_1.BadRequestException('currentPassword is required to set a new password');
            }
            const valid = user.password ? await bcrypt.compare(dto.currentPassword, user.password) : false;
            if (!valid) {
                throw new common_1.UnauthorizedException('Current password is incorrect');
            }
            user.password = await bcrypt.hash(dto.newPassword, 10);
        }
        if (dto.name) {
            user.name = dto.name.trim();
        }
        await this.userRepo.save(user);
        const refreshed = await this.userRepo.findOne({
            where: { id: userId },
            relations: { department: true, headedDepartments: true },
        });
        return { data: this.formatUser(refreshed) };
    }
    async deleteUser(id, currentUserId) {
        if (currentUserId === id) {
            throw new common_1.BadRequestException('You cannot delete your own account');
        }
        await this.dataSource.transaction(async (manager) => {
            const txTaskRepo = manager.getRepository(entities_1.Task);
            const txUserRepo = manager.getRepository(entities_1.User);
            const txCommentRepo = manager.getRepository(entities_1.TaskComment);
            const txActivityRepo = manager.getRepository(entities_1.TaskActivity);
            await txTaskRepo.update({ assignedEmployeeId: id }, { assignedEmployeeId: null });
            await txTaskRepo.update({ assignedHeadId: id }, { assignedHeadId: null });
            const userToDelete = await txUserRepo.findOne({
                where: { id },
                relations: { headedDepartments: true },
            });
            if (!userToDelete) {
                throw new common_1.NotFoundException('User not found');
            }
            userToDelete.headedDepartments = [];
            await txUserRepo.save(userToDelete);
            await txCommentRepo.delete({ authorId: id });
            await txActivityRepo.delete({ actorId: id });
            await txUserRepo.delete({ id });
        });
        return { message: 'User deleted successfully' };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], UsersService);
