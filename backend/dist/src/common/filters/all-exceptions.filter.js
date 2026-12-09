"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var AllExceptionsFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let AllExceptionsFilter = AllExceptionsFilter_1 = class AllExceptionsFilter {
    logger = new common_1.Logger(AllExceptionsFilter_1.name);
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal server error';
        let errors = undefined;
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            const res = exception.getResponse();
            if (typeof res === 'string') {
                message = res;
            }
            else if (typeof res === 'object' && res !== null) {
                const body = res;
                message = body.message ?? exception.message;
                if (Array.isArray(body.message)) {
                    errors = body.message;
                    message = body.message[0] ?? 'Validation failed';
                }
                else if (body.errors) {
                    errors = body.errors;
                }
            }
        }
        else if (exception instanceof typeorm_1.EntityNotFoundError) {
            status = common_1.HttpStatus.NOT_FOUND;
            message = 'Requested record not found';
        }
        else if (exception instanceof typeorm_1.QueryFailedError) {
            const pgCode = exception.driverError?.code;
            if (pgCode === '23505') {
                status = common_1.HttpStatus.CONFLICT;
                message = 'A record with this unique value already exists';
            }
            else if (pgCode === '23503') {
                status = common_1.HttpStatus.BAD_REQUEST;
                message = 'Invalid foreign key reference';
            }
            else if (pgCode === '23514' || pgCode === '22P02') {
                status = common_1.HttpStatus.BAD_REQUEST;
                message = 'Database constraint or format validation failed';
            }
            else {
                this.logger.error(`${request.method} ${request.url} -> ${exception.message}`, exception.stack);
            }
        }
        else if (typeof exception === 'object' &&
            exception !== null &&
            'name' in exception &&
            exception.name === 'MulterError') {
            status = common_1.HttpStatus.BAD_REQUEST;
            message = exception.message || 'File upload error';
        }
        else if (exception instanceof Error) {
            this.logger.error(`${request.method} ${request.url} -> ${exception.message}`, exception.stack);
        }
        response.status(status).json({
            statusCode: status,
            message,
            ...(errors ? { errors } : {}),
            timestamp: new Date().toISOString(),
            path: request.url,
        });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = AllExceptionsFilter_1 = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
