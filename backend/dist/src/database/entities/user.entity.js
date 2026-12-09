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
exports.User = void 0;
const crypto_1 = require("crypto");
const typeorm_1 = require("typeorm");
const enums_1 = require("../enums");
const department_entity_1 = require("./department.entity");
const notification_entity_1 = require("./notification.entity");
const task_entity_1 = require("./task.entity");
const task_activity_entity_1 = require("./task-activity.entity");
const task_comment_entity_1 = require("./task-comment.entity");
const task_document_entity_1 = require("./task-document.entity");
const task_employee_description_entity_1 = require("./task-employee-description.entity");
const task_image_entity_1 = require("./task-image.entity");
const task_modification_entity_1 = require("./task-modification.entity");
const task_requirement_entity_1 = require("./task-requirement.entity");
const task_video_entity_1 = require("./task-video.entity");
const task_work_log_entity_1 = require("./task-work-log.entity");
let User = class User {
    id;
    name;
    email;
    password;
    role;
    departmentId;
    department;
    headedDepartments;
    assignedHeadTasks;
    assignedEmployeeTasks;
    assignedTasks;
    comments;
    activities;
    requestedModifications;
    requirements;
    workLogs;
    notifications;
    uploadedVideos;
    uploadedImages;
    uploadedDocuments;
    taskDescriptions;
    createdAt;
    updatedAt;
    ensureId() {
        if (!this.id)
            this.id = (0, crypto_1.randomUUID)();
        if (!this.updatedAt)
            this.updatedAt = new Date();
    }
};
exports.User = User;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ type: 'text' }),
    __metadata("design:type", String)
], User.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true, select: false }),
    __metadata("design:type", Object)
], User.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.Role, enumName: 'Role', default: enums_1.Role.EMPLOYEE }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], User.prototype, "departmentId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => department_entity_1.Department, (department) => department.users, {
        nullable: true,
        onDelete: 'SET NULL',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'departmentId' }),
    __metadata("design:type", Object)
], User.prototype, "department", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => department_entity_1.Department, (department) => department.heads),
    __metadata("design:type", Array)
], User.prototype, "headedDepartments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_entity_1.Task, (task) => task.assignedHead),
    __metadata("design:type", Array)
], User.prototype, "assignedHeadTasks", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_entity_1.Task, (task) => task.assignedEmployee),
    __metadata("design:type", Array)
], User.prototype, "assignedEmployeeTasks", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => task_entity_1.Task, (task) => task.assignedEmployees),
    __metadata("design:type", Array)
], User.prototype, "assignedTasks", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_comment_entity_1.TaskComment, (comment) => comment.author),
    __metadata("design:type", Array)
], User.prototype, "comments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_activity_entity_1.TaskActivity, (activity) => activity.actor),
    __metadata("design:type", Array)
], User.prototype, "activities", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_modification_entity_1.TaskModification, (mod) => mod.requestedBy),
    __metadata("design:type", Array)
], User.prototype, "requestedModifications", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_requirement_entity_1.TaskRequirement, (req) => req.createdBy),
    __metadata("design:type", Array)
], User.prototype, "requirements", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_work_log_entity_1.TaskWorkLog, (log) => log.createdBy),
    __metadata("design:type", Array)
], User.prototype, "workLogs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => notification_entity_1.Notification, (notif) => notif.user),
    __metadata("design:type", Array)
], User.prototype, "notifications", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_video_entity_1.TaskVideo, (video) => video.uploadedBy),
    __metadata("design:type", Array)
], User.prototype, "uploadedVideos", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_image_entity_1.TaskImage, (image) => image.uploadedBy),
    __metadata("design:type", Array)
], User.prototype, "uploadedImages", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_document_entity_1.TaskDocument, (doc) => doc.uploadedBy),
    __metadata("design:type", Array)
], User.prototype, "uploadedDocuments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => task_employee_description_entity_1.TaskEmployeeDescription, (desc) => desc.user),
    __metadata("design:type", Array)
], User.prototype, "taskDescriptions", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], User.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], User.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], User.prototype, "ensureId", null);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)({ name: 'User' })
], User);
