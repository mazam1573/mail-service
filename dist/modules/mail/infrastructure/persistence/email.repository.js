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
exports.EmailRepository = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../../../shared/infrastructure/database/prisma.service");
let EmailRepository = class EmailRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findByIdempotencyKey(idempotencyKey) {
        return this.prisma.email.findUnique({
            where: { idempotencyKey },
        });
    }
    findById(id) {
        return this.prisma.email.findUnique({
            where: { id },
        });
    }
    create(data) {
        return this.prisma.email.create({
            data: {
                ...data,
                status: client_1.EmailStatus.QUEUED,
            },
        });
    }
    markProcessing(id) {
        return this.prisma.email.update({
            where: { id },
            data: {
                status: client_1.EmailStatus.PROCESSING,
                attemptCount: { increment: 1 },
            },
        });
    }
    markSent(id, messageId) {
        return this.prisma.email.update({
            where: { id },
            data: {
                status: client_1.EmailStatus.SENT,
                messageId,
                sentAt: new Date(),
                lastError: null,
            },
        });
    }
    markFailed(id, error) {
        return this.prisma.email.update({
            where: { id },
            data: {
                status: client_1.EmailStatus.FAILED,
                failedAt: new Date(),
                lastError: error,
            },
        });
    }
    findMany(args) {
        return this.prisma.email.findMany(args);
    }
};
exports.EmailRepository = EmailRepository;
exports.EmailRepository = EmailRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EmailRepository);
//# sourceMappingURL=email.repository.js.map