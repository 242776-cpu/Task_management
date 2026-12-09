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
exports.TasksController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const typeorm_1 = require("@nestjs/typeorm");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const typeorm_2 = require("typeorm");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const entities_1 = require("../../database/entities");
const enums_1 = require("../../database/enums");
const task_dto_1 = require("./dto/task.dto");
const multer_config_1 = require("./multer.config");
const tasks_service_1 = require("./tasks.service");
let TasksController = class TasksController {
    tasksService;
    userRepo;
    constructor(tasksService, userRepo) {
        this.tasksService = tasksService;
        this.userRepo = userRepo;
    }
    async getAll(user, all, rawLimit, rawPage, rawStatus, departmentId, rawDepartmentIds) {
        const isAll = all === 'true' || rawLimit === 'all';
        let page;
        let limit;
        if (!isAll && rawLimit !== undefined) {
            const parsedLimit = Number(rawLimit);
            if (!isNaN(parsedLimit) && parsedLimit > 0) {
                limit = Math.min(parsedLimit, 100000);
                page = Math.max(Number(rawPage) || 1, 1);
            }
        }
        else if (!isAll && rawPage !== undefined) {
            page = Math.max(Number(rawPage) || 1, 1);
            limit = 50;
        }
        let status;
        if (rawStatus) {
            if (!Object.values(enums_1.TaskStatus).includes(rawStatus)) {
                throw new common_1.BadRequestException('Invalid task status');
            }
            status = rawStatus;
        }
        let departmentIds;
        let assignedEmployeeId;
        if (user.role === enums_1.Role.DEPARTMENT_HEAD) {
            const userWithLedDepts = await this.userRepo.findOne({
                where: { id: user.id },
                relations: { headedDepartments: true },
            });
            const ledIds = userWithLedDepts?.headedDepartments.map((d) => d.id) || [];
            departmentIds = ledIds.length > 0 ? ledIds : ['NO_DEPT_ASSIGNED'];
        }
        else if (user.role === enums_1.Role.EMPLOYEE) {
            assignedEmployeeId = user.id;
        }
        else if (typeof rawDepartmentIds === 'string') {
            departmentIds = rawDepartmentIds.split(',').map((s) => s.trim()).filter(Boolean);
        }
        else if (Array.isArray(rawDepartmentIds)) {
            departmentIds = rawDepartmentIds.map((s) => String(s).trim()).filter(Boolean);
        }
        return this.tasksService.getAllTasks({
            page,
            limit,
            status,
            departmentId,
            departmentIds,
            assignedEmployeeId,
        });
    }
    async importTasks(file, user) {
        if (!file) {
            throw new common_1.BadRequestException('No Excel file uploaded. Please upload a .xlsx file.');
        }
        const result = await this.tasksService.importTasksFromExcel(file.buffer, user);
        return { data: result };
    }
    bulkDelete(dto, user) {
        return this.tasksService.deleteBulkTasks(dto.ids, user);
    }
    async create(dto, user) {
        const task = await this.tasksService.createTask(dto, user);
        return { data: task };
    }
    async getById(id, user) {
        const task = await this.tasksService.getTaskById(id, user);
        return { data: task };
    }
    async updateStatus(id, dto, user) {
        const task = await this.tasksService.updateTaskStatus(id, dto.status, user);
        return { data: task };
    }
    async assignEmployee(id, dto, user) {
        const task = Array.isArray(dto.employeeIds)
            ? await this.tasksService.assignEmployees(id, dto.employeeIds, user)
            : await this.tasksService.assignEmployee(id, dto.employeeId ?? null, user);
        return { data: task };
    }
    async addModification(id, dto, user) {
        const task = await this.tasksService.addModification(id, dto, user);
        return { data: task };
    }
    async updateModificationStatus(id, modId, dto, user) {
        const task = await this.tasksService.updateModificationStatus(id, modId, dto.status, user);
        return { data: task };
    }
    async uploadVideo(taskId, files, body, user) {
        if (!files || files.length === 0) {
            throw new common_1.BadRequestException('No video files uploaded. Please upload .mp4 or .mov video files.');
        }
        try {
            const task = await this.tasksService.assertCanAccessTask(taskId, user);
            const deptName = task.assignedDepartment?.name?.toLowerCase() || '';
            if (!deptName.includes('video')) {
                throw new common_1.ForbiddenException('Video uploads are only permitted for tasks in the Video Editing department.');
            }
            const createdVideos = await this.saveUploadedMedia('video', taskId, files, body, user.id);
            return {
                data: createdVideos.length === 1 ? createdVideos[0] : createdVideos,
                items: createdVideos,
                count: createdVideos.length,
            };
        }
        catch (err) {
            this.cleanupOrphanFiles(files);
            throw err;
        }
    }
    async getVideos(taskId, user) {
        return { data: await this.tasksService.getMedia('video', taskId, user) };
    }
    async bulkDeleteVideos(taskId, dto, user) {
        const result = await this.tasksService.bulkDeleteMedia('video', taskId, dto.videoIds, Boolean(dto.all), user);
        return { message: 'Videos deleted successfully', data: result };
    }
    async deleteVideo(taskId, videoId, user) {
        const video = await this.tasksService.deleteMedia('video', taskId, videoId, user);
        return { message: 'Video deleted successfully', data: video };
    }
    async uploadImage(taskId, files, body, user) {
        if (!files || files.length === 0) {
            throw new common_1.BadRequestException('No image files uploaded. Please upload JPEG, PNG, or RAW files.');
        }
        try {
            const task = await this.tasksService.assertCanAccessTask(taskId, user);
            const deptName = task.assignedDepartment?.name?.toLowerCase() || '';
            if (!deptName.includes('graphic')) {
                throw new common_1.ForbiddenException('Image uploads are only permitted for tasks in the Graphic Designing department.');
            }
            const createdImages = await this.saveUploadedMedia('image', taskId, files, body, user.id);
            return {
                data: createdImages.length === 1 ? createdImages[0] : createdImages,
                items: createdImages,
                count: createdImages.length,
            };
        }
        catch (err) {
            this.cleanupOrphanFiles(files);
            throw err;
        }
    }
    async getImages(taskId, user) {
        return { data: await this.tasksService.getMedia('image', taskId, user) };
    }
    async bulkDeleteImages(taskId, dto, user) {
        const result = await this.tasksService.bulkDeleteMedia('image', taskId, dto.imageIds, Boolean(dto.all), user);
        return { message: 'Images deleted successfully', data: result };
    }
    async deleteImage(taskId, imageId, user) {
        const image = await this.tasksService.deleteMedia('image', taskId, imageId, user);
        return { message: 'Image deleted successfully', data: image };
    }
    async uploadDocument(taskId, files, body, user) {
        if (!files || files.length === 0) {
            throw new common_1.BadRequestException('No document files uploaded. Please upload Word (.doc, .docx) or PowerPoint (.ppt, .pptx) files.');
        }
        try {
            const task = await this.tasksService.assertCanAccessTask(taskId, user);
            const deptName = task.assignedDepartment?.name?.toLowerCase() || '';
            const isDocSupportedDept = deptName.includes('social') ||
                deptName.includes('socail') ||
                deptName.includes('seo') ||
                deptName.includes('develop') ||
                deptName.includes('content');
            if (!isDocSupportedDept) {
                throw new common_1.ForbiddenException('Document uploads are only permitted for tasks in Social Media, SEO, Development, and Content Writing departments.');
            }
            const createdDocs = await this.saveUploadedMedia('document', taskId, files, body, user.id);
            return {
                data: createdDocs.length === 1 ? createdDocs[0] : createdDocs,
                items: createdDocs,
                count: createdDocs.length,
            };
        }
        catch (err) {
            this.cleanupOrphanFiles(files);
            throw err;
        }
    }
    async getDocuments(taskId, user) {
        return { data: await this.tasksService.getMedia('document', taskId, user) };
    }
    async bulkDeleteDocuments(taskId, dto, user) {
        const result = await this.tasksService.bulkDeleteMedia('document', taskId, dto.documentIds, Boolean(dto.all), user);
        return { message: 'Documents deleted successfully', data: result };
    }
    async deleteDocument(taskId, documentId, user) {
        const document = await this.tasksService.deleteMedia('document', taskId, documentId, user);
        return { message: 'Document deleted successfully', data: document };
    }
    async addEmployeeDescription(taskId, dto, user) {
        const task = await this.tasksService.addEmployeeDescription(taskId, user, dto.content);
        return { data: task };
    }
    async updateEmployeeDescription(taskId, descId, dto, user) {
        const task = await this.tasksService.updateEmployeeDescription(taskId, descId, user, dto.content);
        return { data: task };
    }
    async deleteEmployeeDescription(taskId, descId, user) {
        const task = await this.tasksService.deleteEmployeeDescription(taskId, descId, user);
        return { data: task };
    }
    delete(id, user) {
        return this.tasksService.deleteTask(id, user);
    }
    cleanupOrphanFiles(files) {
        for (const file of files) {
            try {
                if (file.path && fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path);
                }
            }
            catch {
                // Ignore cleanup errors
            }
        }
    }
    async saveUploadedMedia(kind, taskId, files, body, userId) {
        const titleInput = body.title ? String(body.title).trim() : undefined;
        const notes = body.notes ? String(body.notes).trim() : undefined;
        const folder = kind === 'video' ? 'videos' : kind === 'image' ? 'images' : 'documents';
        const created = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const ext = path.extname(file.originalname).toLowerCase();
            let docType;
            if (kind === 'document') {
                docType = ['.ppt', '.pptx', '.pps', '.ppsx', '.pot', '.potx'].includes(ext) ? 'PPT' : 'WORD';
            }
            const itemTitle = files.length === 1 && titleInput ? titleInput : titleInput ? `${titleInput} (${i + 1})` : undefined;
            const record = await this.tasksService.addMedia(kind, taskId, {
                uploadedById: userId,
                fileName: file.originalname,
                fileUrl: `/uploads/${folder}/${file.filename}`,
                fileSize: file.size,
                mimeType: file.mimetype,
                docType,
                title: itemTitle,
                notes,
            });
            created.push(record);
        }
        return created;
    }
};
exports.TasksController = TasksController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('all')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Query)('page')),
    __param(4, (0, common_1.Query)('status')),
    __param(5, (0, common_1.Query)('departmentId')),
    __param(6, (0, common_1.Query)('departmentIds')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "getAll", null);
__decorate([
    (0, common_1.Post)('import'),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', multer_config_1.excelMulterOptions)),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "importTasks", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [task_dto_1.BulkDeleteTasksDto, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "bulkDelete", null);
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [task_dto_1.CreateTaskDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "getById", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, task_dto_1.UpdateTaskStatusDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Patch)(':id/assign'),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, task_dto_1.AssignEmployeeDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "assignEmployee", null);
__decorate([
    (0, common_1.Post)(':id/modifications'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, task_dto_1.CreateModificationDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "addModification", null);
__decorate([
    (0, common_1.Patch)(':id/modifications/:modId/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('modId')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, task_dto_1.UpdateModificationStatusDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "updateModificationStatus", null);
__decorate([
    (0, common_1.Post)(':id/videos'),
    (0, common_1.UseInterceptors)((0, platform_express_1.AnyFilesInterceptor)(multer_config_1.videoMulterOptions)),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array, task_dto_1.UploadMediaDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "uploadVideo", null);
__decorate([
    (0, common_1.Get)(':id/videos'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "getVideos", null);
__decorate([
    (0, common_1.Post)(':id/videos/bulk-delete'),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, task_dto_1.BulkDeleteVideosDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "bulkDeleteVideos", null);
__decorate([
    (0, common_1.Delete)(':id/videos/:videoId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('videoId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "deleteVideo", null);
__decorate([
    (0, common_1.Post)(':id/images'),
    (0, common_1.UseInterceptors)((0, platform_express_1.AnyFilesInterceptor)(multer_config_1.imageMulterOptions)),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array, task_dto_1.UploadMediaDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "uploadImage", null);
__decorate([
    (0, common_1.Get)(':id/images'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "getImages", null);
__decorate([
    (0, common_1.Post)(':id/images/bulk-delete'),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, task_dto_1.BulkDeleteImagesDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "bulkDeleteImages", null);
__decorate([
    (0, common_1.Delete)(':id/images/:imageId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('imageId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "deleteImage", null);
__decorate([
    (0, common_1.Post)(':id/documents'),
    (0, common_1.UseInterceptors)((0, platform_express_1.AnyFilesInterceptor)(multer_config_1.documentMulterOptions)),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array, task_dto_1.UploadMediaDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "uploadDocument", null);
__decorate([
    (0, common_1.Get)(':id/documents'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "getDocuments", null);
__decorate([
    (0, common_1.Post)(':id/documents/bulk-delete'),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, task_dto_1.BulkDeleteDocumentsDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "bulkDeleteDocuments", null);
__decorate([
    (0, common_1.Delete)(':id/documents/:documentId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('documentId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "deleteDocument", null);
__decorate([
    (0, common_1.Post)(':id/employee-descriptions'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, task_dto_1.EmployeeDescriptionDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "addEmployeeDescription", null);
__decorate([
    (0, common_1.Patch)(':id/employee-descriptions/:descId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('descId')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, task_dto_1.EmployeeDescriptionDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "updateEmployeeDescription", null);
__decorate([
    (0, common_1.Delete)(':id/employee-descriptions/:descId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('descId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "deleteEmployeeDescription", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)(enums_1.Role.SUPER_ADMIN, enums_1.Role.ADMIN, enums_1.Role.DEPARTMENT_HEAD),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "delete", null);
exports.TasksController = TasksController = __decorate([
    (0, common_1.Controller)('tasks'),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.User)),
    __metadata("design:paramtypes", [tasks_service_1.TasksService,
        typeorm_2.Repository])
], TasksController);
