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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
const crypto_1 = require("crypto");
const typeorm_1 = require("typeorm");
const enums_1 = require("../enums");
const department_entity_1 = require("./department.entity");
const notification_entity_1 = require("./notification.entity");
const task_activity_entity_1 = require("./task-activity.entity");
const task_comment_entity_1 = require("./task-comment.entity");
const task_document_entity_1 = require("./task-document.entity");
const task_employee_description_entity_1 = require("./task-employee-description.entity");
const task_image_entity_1 = require("./task-image.entity");
const task_modification_entity_1 = require("./task-modification.entity");
const task_requirement_entity_1 = require("./task-requirement.entity");
const task_subtask_entity_1 = require("./task-subtask.entity");
const task_video_entity_1 = require("./task-video.entity");
const task_work_log_entity_1 = require("./task-work-log.entity");
const user_entity_1 = require("./user.entity");
let Task = class Task {
    id;
    title;
    description;
    status;
    priority;
    dueDate;
    assignedDepartmentId;
    assignedDepartment;
    assignedHeadId;
    assignedHead;
    assignedEmployeeId;
    assignedEmployee;
    assignedEmployees;
    subtasks;
    comments;
    activities;
    modifications;
    requirements;
    workLogs;
    videos;
    images;
    documents;
    employeeDescriptions;
    notifications;
    createdAt;
    updatedAt;
    ensureId() {
        if (!this.id)
            this.id = (0, crypto_1.randomUUID)();
        if (!this.updatedAt)
            this.updatedAt = new Date();
    }
};
exports.Task = Task;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ type: 'text' }),
    __metadata("design:type", String)
], Task.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Task.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Task.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.TaskStatus, enumName: 'TaskStatus', default: enums_1.TaskStatus.PENDING }),
    __metadata("design:type", String)
], Task.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.TaskPriority, enumName: 'TaskPriority', default: enums_1.TaskPriority.MEDIUM }),
    __metadata("design:type", String)
], Task.prototype, "priority", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], Task.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Task.prototype, "assignedDepartmentId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => department_entity_1.Department, (department) => department.assignedTasks, {
        nullable: true,
        onDelete: 'SET NULL',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'assignedDepartmentId' }),
    __metadata("design:type", Object)
], Task.prototype, "assignedDepartment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Task.prototype, "assignedHeadId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.assignedHeadTasks, {
        nullable: true,
        onDelete: 'SET NULL',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'assignedHeadId' }),
    __metadata("design:type", Object)
], Task.prototype, "assignedHead", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Task.prototype, "assignedEmployeeId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.assignedEmployeeTasks, {
        nullable: true,
        onDelete: 'SET NULL',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'assignedEmployeeId' }),
    __metadata("design:type", Object)
], Task.prototype, "assignedEmployee", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => user_entity_1.User, (user) => user.assignedTasks),
    (0, typeorm_1.JoinTable)({
        name: '_TaskAssignedEmployees',
        joinColumn: { name: 'A', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'B', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], Task.prototype, "assignedEmployees", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_subtask_entity_1.TaskSubtask, (subtask) => subtask.task),
    __metadata("design:type", Array)
], Task.prototype, "subtasks", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_comment_entity_1.TaskComment, (comment) => comment.task),
    __metadata("design:type", Array)
], Task.prototype, "comments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_activity_entity_1.TaskActivity, (activity) => activity.task),
    __metadata("design:type", Array)
], Task.prototype, "activities", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_modification_entity_1.TaskModification, (mod) => mod.task),
    __metadata("design:type", Array)
], Task.prototype, "modifications", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_requirement_entity_1.TaskRequirement, (req) => req.task),
    __metadata("design:type", Array)
], Task.prototype, "requirements", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_work_log_entity_1.TaskWorkLog, (log) => log.task),
    __metadata("design:type", Array)
], Task.prototype, "workLogs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_video_entity_1.TaskVideo, (video) => video.task),
    __metadata("design:type", Array)
], Task.prototype, "videos", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_image_entity_1.TaskImage, (image) => image.task),
    __metadata("design:type", Array)
], Task.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_document_entity_1.TaskDocument, (doc) => doc.task),
    __metadata("design:type", Array)
], Task.prototype, "documents", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_employee_description_entity_1.TaskEmployeeDescription, (desc) => desc.task),
    __metadata("design:type", Array)
], Task.prototype, "employeeDescriptions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => notification_entity_1.Notification, (notif) => notif.task),
    __metadata("design:type", Array)
], Task.prototype, "notifications", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Task.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Task.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Task.prototype, "ensureId", null);
exports.Task = Task = __decorate([
    (0, typeorm_1.Entity)({ name: 'Task' }),
    (0, typeorm_1.Index)('Task_status_idx', ['status']),
    (0, typeorm_1.Index)('Task_priority_idx', ['priority']),
    (0, typeorm_1.Index)('Task_assignedDepartmentId_idx', ['assignedDepartmentId']),
    (0, typeorm_1.Index)('IDX_Task_dueDate', ['dueDate']),
    (0, typeorm_1.Index)('IDX_Task_updatedAt', ['updatedAt'])
], Task);
