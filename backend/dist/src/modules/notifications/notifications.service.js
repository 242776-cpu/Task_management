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
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
const enums_1 = require("../../database/enums");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    notificationRepo;
    userRepo;
    dataSource;
    logger = new common_1.Logger(NotificationsService_1.name);
    constructor(notificationRepo, userRepo, dataSource) {
        this.notificationRepo = notificationRepo;
        this.userRepo = userRepo;
        this.dataSource = dataSource;
    }
    async getUserNotifications(userId, role) {
        if (role === enums_1.Role.ADMIN ||
            role === enums_1.Role.SUPER_ADMIN ||
            role === enums_1.Role.DEPARTMENT_HEAD) {
            await this.syncOverdueTaskNotifications(userId, role);
        }
        const notifications = await this.notificationRepo.find({
            where: { userId },
            order: { createdAt: 'DESC' },
            take: 50,
        });
        const unreadCount = notifications.filter((n) => !n.isRead).length;
        return { notifications, unreadCount };
    }
    async syncOverdueTaskNotifications(userId, role) {
        let ledIds = [];
        if (role === enums_1.Role.DEPARTMENT_HEAD) {
            const userWithLedDepts = await this.userRepo.findOne({
                where: { id: userId },
                relations: { headedDepartments: true },
            });
            ledIds = userWithLedDepts?.headedDepartments.map((d) => d.id) || [];
            if (ledIds.length === 0)
                return;
        }
        await this.dataSource.transaction(async (manager) => {
            const taskQb = manager
                .getRepository(entities_1.Task)
                .createQueryBuilder('task')
                .select(['task.id', 'task.title', 'task.dueDate'])
                .where('task.dueDate < :now', { now: new Date() })
                .andWhere('task.status NOT IN (:...doneStatuses)', {
                doneStatuses: [enums_1.TaskStatus.COMPLETED, enums_1.TaskStatus.CANCELLED],
            })
                .andWhere((qb) => {
                const subQuery = qb
                    .subQuery()
                    .select('1')
                    .from(entities_1.Notification, 'n')
                    .where('n.userId = :userId')
                    .andWhere('n.taskId = task.id')
                    .andWhere('n.type = :type')
                    .getQuery();
                return `NOT EXISTS ${subQuery}`;
            })
                .setParameters({ userId, type: 'TASK_OVERDUE' });
            if (role === enums_1.Role.DEPARTMENT_HEAD) {
                taskQb.andWhere('task.assignedDepartmentId IN (:...ledIds)', { ledIds });
            }
            const missingOverdueTasks = await taskQb.getMany();
            if (missingOverdueTasks.length === 0)
                return;
            const notifRepo = manager.getRepository(entities_1.Notification);
            const newNotifs = missingOverdueTasks.map((task) => notifRepo.create({
                userId,
                taskId: task.id,
                type: 'TASK_OVERDUE',
                title: 'Task Overdue',
                message: `Task "${task.title}" passed its due date.`,
            }));
            await notifRepo.save(newNotifs);
        });
    }
    async markAsRead(notificationId, userId) {
        await this.notificationRepo.update({ id: notificationId, userId }, { isRead: true });
        return { message: 'Notification marked as read' };
    }
    async markAllAsRead(userId) {
        await this.notificationRepo.update({ userId, isRead: false }, { isRead: true });
        return { message: 'All notifications marked as read' };
    }
    async createAssignmentNotification(targetUserId, taskId, taskTitle, assignedByName) {
        try {
            const notification = this.notificationRepo.create({
                userId: targetUserId,
                taskId,
                type: 'TASK_ASSIGNED',
                title: 'New Task Assigned',
                message: `${assignedByName || 'A team lead'} assigned you to "${taskTitle}".`,
            });
            await this.notificationRepo.save(notification);
        }
        catch (err) {
            this.logger.error('Failed to create assignment notification', err);
        }
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.Notification)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], NotificationsService);
