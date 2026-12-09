"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ALL_ENTITIES = exports.User = exports.TaskWorkLog = exports.TaskVideo = exports.TaskSubtask = exports.TaskRequirement = exports.TaskModification = exports.TaskImage = exports.TaskEmployeeDescription = exports.TaskDocument = exports.TaskComment = exports.TaskActivity = exports.Task = exports.Notification = exports.Department = exports.AuditLog = void 0;
const audit_log_entity_1 = require("./audit-log.entity");
Object.defineProperty(exports, "AuditLog", { enumerable: true, get: function () { return audit_log_entity_1.AuditLog; } });
const department_entity_1 = require("./department.entity");
Object.defineProperty(exports, "Department", { enumerable: true, get: function () { return department_entity_1.Department; } });
const notification_entity_1 = require("./notification.entity");
Object.defineProperty(exports, "Notification", { enumerable: true, get: function () { return notification_entity_1.Notification; } });
const task_entity_1 = require("./task.entity");
Object.defineProperty(exports, "Task", { enumerable: true, get: function () { return task_entity_1.Task; } });
const task_activity_entity_1 = require("./task-activity.entity");
Object.defineProperty(exports, "TaskActivity", { enumerable: true, get: function () { return task_activity_entity_1.TaskActivity; } });
const task_comment_entity_1 = require("./task-comment.entity");
Object.defineProperty(exports, "TaskComment", { enumerable: true, get: function () { return task_comment_entity_1.TaskComment; } });
const task_document_entity_1 = require("./task-document.entity");
Object.defineProperty(exports, "TaskDocument", { enumerable: true, get: function () { return task_document_entity_1.TaskDocument; } });
const task_employee_description_entity_1 = require("./task-employee-description.entity");
Object.defineProperty(exports, "TaskEmployeeDescription", { enumerable: true, get: function () { return task_employee_description_entity_1.TaskEmployeeDescription; } });
const task_image_entity_1 = require("./task-image.entity");
Object.defineProperty(exports, "TaskImage", { enumerable: true, get: function () { return task_image_entity_1.TaskImage; } });
const task_modification_entity_1 = require("./task-modification.entity");
Object.defineProperty(exports, "TaskModification", { enumerable: true, get: function () { return task_modification_entity_1.TaskModification; } });
const task_requirement_entity_1 = require("./task-requirement.entity");
Object.defineProperty(exports, "TaskRequirement", { enumerable: true, get: function () { return task_requirement_entity_1.TaskRequirement; } });
const task_subtask_entity_1 = require("./task-subtask.entity");
Object.defineProperty(exports, "TaskSubtask", { enumerable: true, get: function () { return task_subtask_entity_1.TaskSubtask; } });
const task_video_entity_1 = require("./task-video.entity");
Object.defineProperty(exports, "TaskVideo", { enumerable: true, get: function () { return task_video_entity_1.TaskVideo; } });
const task_work_log_entity_1 = require("./task-work-log.entity");
Object.defineProperty(exports, "TaskWorkLog", { enumerable: true, get: function () { return task_work_log_entity_1.TaskWorkLog; } });
const user_entity_1 = require("./user.entity");
Object.defineProperty(exports, "User", { enumerable: true, get: function () { return user_entity_1.User; } });
exports.ALL_ENTITIES = [
    audit_log_entity_1.AuditLog,
    user_entity_1.User,
    department_entity_1.Department,
    task_entity_1.Task,
    task_subtask_entity_1.TaskSubtask,
    task_comment_entity_1.TaskComment,
    task_activity_entity_1.TaskActivity,
    task_modification_entity_1.TaskModification,
    task_requirement_entity_1.TaskRequirement,
    task_work_log_entity_1.TaskWorkLog,
    notification_entity_1.Notification,
    task_video_entity_1.TaskVideo,
    task_image_entity_1.TaskImage,
    task_document_entity_1.TaskDocument,
    task_employee_description_entity_1.TaskEmployeeDescription,
];
