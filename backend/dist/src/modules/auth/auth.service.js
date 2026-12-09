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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const bcrypt = __importStar(require("bcryptjs"));
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
const enums_1 = require("../../database/enums");
const activity_logs_service_1 = require("../activity-logs/activity-logs.service");
let AuthService = class AuthService {
    userRepo;
    deptRepo;
    jwtService;
    activityLogs;
    constructor(userRepo, deptRepo, jwtService, activityLogs) {
        this.userRepo = userRepo;
        this.deptRepo = deptRepo;
        this.jwtService = jwtService;
        this.activityLogs = activityLogs;
    }
    async register(dto, ipAddress) {
        const email = dto.email.trim().toLowerCase();
        const existing = await this.userRepo.findOne({ where: { email } });
        if (existing) {
            throw new common_1.ConflictException('A user with this email already exists');
        }
        let departmentId = null;
        if (dto.departmentId) {
            const dept = await this.deptRepo.findOne({ where: { id: dto.departmentId } });
            if (!dept) {
                throw new common_1.BadRequestException('Selected department does not exist');
            }
            departmentId = dept.id;
        }
        const hashedPassword = await bcrypt.hash(dto.password, 12);
        const created = await this.userRepo.save(this.userRepo.create({
            name: dto.name.trim(),
            email,
            password: hashedPassword,
            role: enums_1.Role.EMPLOYEE,
            departmentId,
        }));
        const fullUser = await this.userRepo.findOne({
            where: { id: created.id },
            relations: { department: true, headedDepartments: true },
        });
        const token = await this.jwtService.signAsync({
            id: created.id,
            email: created.email,
            name: created.name,
            role: created.role,
            departmentId: created.departmentId,
        });
        await this.activityLogs.record({
            actorId: created.id,
            actorEmail: created.email,
            actorRole: created.role,
            action: 'AUTH_REGISTER',
            resource: 'AUTH',
            resourceId: created.id,
            details: `Registered as ${created.role}`,
            ipAddress,
        });
        const { password: _, ...userWithoutPassword } = fullUser;
        return {
            message: 'Registration successful',
            data: {
                token,
                user: {
                    ...userWithoutPassword,
                    headedDepartments: (fullUser?.headedDepartments || []).map((d) => ({
                        id: d.id,
                        name: d.name,
                    })),
                },
            },
        };
    }
    async login(dto, ipAddress) {
        const email = dto.email.trim().toLowerCase();
        const user = await this.userRepo
            .createQueryBuilder('user')
            .addSelect('user.password')
            .leftJoinAndSelect('user.department', 'department')
            .leftJoinAndSelect('user.headedDepartments', 'headedDepartments')
            .where('user.email = :email', { email })
            .getOne();
        if (!user || !user.password) {
            await this.activityLogs.record({
                actorEmail: email,
                action: 'AUTH_LOGIN_FAILED',
                resource: 'AUTH',
                details: 'Unknown email or password not configured',
                ipAddress,
            });
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        const isValid = await bcrypt.compare(dto.password, user.password);
        if (!isValid) {
            await this.activityLogs.record({
                actorId: user.id,
                actorEmail: user.email,
                actorRole: user.role,
                action: 'AUTH_LOGIN_FAILED',
                resource: 'AUTH',
                resourceId: user.id,
                details: 'Incorrect password',
                ipAddress,
            });
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        const token = await this.jwtService.signAsync({
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            departmentId: user.departmentId,
        });
        await this.activityLogs.record({
            actorId: user.id,
            actorEmail: user.email,
            actorRole: user.role,
            action: 'AUTH_LOGIN_SUCCESS',
            resource: 'AUTH',
            resourceId: user.id,
            ipAddress,
        });
        const { password: _, ...userWithoutPassword } = user;
        return {
            message: 'Login successful',
            data: {
                token,
                user: {
                    ...userWithoutPassword,
                    headedDepartments: (user.headedDepartments || []).map((d) => ({ id: d.id, name: d.name })),
                },
            },
        };
    }
    async getMe(userId) {
        const user = await this.userRepo.findOne({
            where: { id: userId },
            relations: {
                department: true,
                headedDepartments: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return {
            data: {
                ...user,
                headedDepartments: (user.headedDepartments || []).map((d) => ({ id: d.id, name: d.name })),
            },
        };
    }
    async logout(userId, email, role, ipAddress) {
        await this.activityLogs.record({
            actorId: userId,
            actorEmail: email,
            actorRole: role,
            action: 'AUTH_LOGOUT',
            resource: 'AUTH',
            resourceId: userId,
            ipAddress,
        });
        return { message: 'Logged out successfully' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.Department)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        jwt_1.JwtService,
        activity_logs_service_1.ActivityLogsService])
], AuthService);
