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
exports.UploadMediaDto = exports.EmployeeDescriptionDto = exports.BulkDeleteDocumentsDto = exports.BulkDeleteImagesDto = exports.BulkDeleteVideosDto = exports.BulkDeleteTasksDto = exports.UpdateModificationStatusDto = exports.ModificationStatus = exports.CreateModificationDto = exports.AssignEmployeeDto = exports.UpdateTaskStatusDto = exports.CreateTaskDto = void 0;
const enums_1 = require("../../../database/enums");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateTaskDto {
    title;
    description;
    priority = enums_1.TaskPriority.MEDIUM;
    dueDate;
    assignedDepartmentId;
    assignedHeadId;
    assignedEmployeeId;
    assignedEmployeeIds;
}
exports.CreateTaskDto = CreateTaskDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Title is required' }),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateTaskDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], CreateTaskDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(enums_1.TaskPriority),
    __metadata("design:type", String)
], CreateTaskDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], CreateTaskDto.prototype, "dueDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTaskDto.prototype, "assignedDepartmentId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTaskDto.prototype, "assignedHeadId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTaskDto.prototype, "assignedEmployeeId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateTaskDto.prototype, "assignedEmployeeIds", void 0);
class UpdateTaskStatusDto {
    status;
}
exports.UpdateTaskStatusDto = UpdateTaskStatusDto;
__decorate([
    (0, class_validator_1.IsEnum)(enums_1.TaskStatus, { message: 'Invalid task status' }),
    __metadata("design:type", String)
], UpdateTaskStatusDto.prototype, "status", void 0);
class AssignEmployeeDto {
    employeeId;
    employeeIds;
}
exports.AssignEmployeeDto = AssignEmployeeDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_obj, val) => val !== null),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], AssignEmployeeDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], AssignEmployeeDto.prototype, "employeeIds", void 0);
class CreateModificationDto {
    title;
    description;
}
exports.CreateModificationDto = CreateModificationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateModificationDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Description is required' }),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], CreateModificationDto.prototype, "description", void 0);
var ModificationStatus;
(function (ModificationStatus) {
    ModificationStatus["PENDING"] = "PENDING";
    ModificationStatus["IN_PROGRESS"] = "IN_PROGRESS";
    ModificationStatus["COMPLETED"] = "COMPLETED";
})(ModificationStatus || (exports.ModificationStatus = ModificationStatus = {}));
class UpdateModificationStatusDto {
    status;
}
exports.UpdateModificationStatusDto = UpdateModificationStatusDto;
__decorate([
    (0, class_validator_1.IsEnum)(ModificationStatus, { message: 'Invalid modification status' }),
    __metadata("design:type", String)
], UpdateModificationStatusDto.prototype, "status", void 0);
class BulkDeleteTasksDto {
    ids;
}
exports.BulkDeleteTasksDto = BulkDeleteTasksDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)({ message: 'Task ids array is required' }),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], BulkDeleteTasksDto.prototype, "ids", void 0);
class BulkDeleteVideosDto {
    videoIds;
    all;
}
exports.BulkDeleteVideosDto = BulkDeleteVideosDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], BulkDeleteVideosDto.prototype, "videoIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], BulkDeleteVideosDto.prototype, "all", void 0);
class BulkDeleteImagesDto {
    imageIds;
    all;
}
exports.BulkDeleteImagesDto = BulkDeleteImagesDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], BulkDeleteImagesDto.prototype, "imageIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], BulkDeleteImagesDto.prototype, "all", void 0);
class BulkDeleteDocumentsDto {
    documentIds;
    all;
}
exports.BulkDeleteDocumentsDto = BulkDeleteDocumentsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], BulkDeleteDocumentsDto.prototype, "documentIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], BulkDeleteDocumentsDto.prototype, "all", void 0);
class EmployeeDescriptionDto {
    content;
}
exports.EmployeeDescriptionDto = EmployeeDescriptionDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Description content is required' }),
    __metadata("design:type", String)
], EmployeeDescriptionDto.prototype, "content", void 0);
class UploadMediaDto {
    title;
    notes;
}
exports.UploadMediaDto = UploadMediaDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], UploadMediaDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], UploadMediaDto.prototype, "notes", void 0);
