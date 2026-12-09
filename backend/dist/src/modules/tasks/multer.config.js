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
Object.defineProperty(exports, "__esModule", { value: true });
exports.documentMulterOptions = exports.imageMulterOptions = exports.videoMulterOptions = exports.excelMulterOptions = void 0;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs"));
const multer = __importStar(require("multer"));
const path = __importStar(require("path"));
function createDiskStorage(subDir) {
    const dir = path.resolve(process.cwd(), 'uploads', subDir);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    return multer.diskStorage({
        destination: (_req, _file, cb) => cb(null, dir),
        filename: (_req, file, cb) => {
            const ext = path.extname(file.originalname).toLowerCase();
            const cleanBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
            cb(null, `${Date.now()}-${cleanBase}${ext}`);
        },
    });
}
const allowedVideoExts = new Set(['.mp4', '.mov']);
const allowedImageExts = new Set([
    '.jpg', '.jpeg', '.png', '.webp', '.svg', '.bmp', '.tif', '.tiff',
    '.raw', '.dng', '.cr2', '.cr3', '.nef', '.arw', '.rw2', '.orf', '.pef',
    '.psd', '.ai',
]);
const allowedDocExts = new Set([
    '.doc', '.docx', '.dot', '.dotx',
    '.ppt', '.pptx', '.pps', '.ppsx', '.pot', '.potx',
]);
exports.excelMulterOptions = {
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
};
exports.videoMulterOptions = {
    storage: createDiskStorage('videos'),
    fileFilter: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedVideoExts.has(ext)) {
            cb(null, true);
        }
        else {
            cb(new common_1.BadRequestException('Only .mp4 and .mov video files are allowed'), false);
        }
    },
};
exports.imageMulterOptions = {
    storage: createDiskStorage('images'),
    fileFilter: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedImageExts.has(ext)) {
            cb(null, true);
        }
        else {
            cb(new common_1.BadRequestException('Only JPEG, PNG, RAW, and graphic design files (.jpg, .png, .raw, .dng, .cr2, .nef, .arw, .psd, etc.) are allowed'), false);
        }
    },
};
exports.documentMulterOptions = {
    storage: createDiskStorage('documents'),
    fileFilter: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedDocExts.has(ext)) {
            cb(null, true);
        }
        else {
            cb(new common_1.BadRequestException('Only Microsoft Word (.doc, .docx) and PowerPoint (.ppt, .pptx) documents are allowed.'), false);
        }
    },
};
