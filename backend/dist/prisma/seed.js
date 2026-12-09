"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
const demoTitles = [
    'Prepare weekly Youtube upload',
    'Fix bugs in the mobile app',
    'Optimize landing page for keyword X',
    'Write blog post about new feature',
    'Design new logo for the client',
];
async function main() {
    const hashedPassword = await bcryptjs_1.default.hash('password123', 10);
    const [video, dev, seo, content, graphics] = await Promise.all([
        prisma.department.upsert({ where: { name: 'Video Editing' }, update: {}, create: { name: 'Video Editing' } }),
        prisma.department.upsert({ where: { name: 'Development' }, update: {}, create: { name: 'Development' } }),
        prisma.department.upsert({ where: { name: 'SEO' }, update: {}, create: { name: 'SEO' } }),
        prisma.department.upsert({ where: { name: 'Content Writing' }, update: {}, create: { name: 'Content Writing' } }),
        prisma.department.upsert({ where: { name: 'Graphics' }, update: {}, create: { name: 'Graphics' } }),
    ]);
    const pass123456 = await bcryptjs_1.default.hash('123456', 10);
    const [alex, jamie, priya, sam, hisham] = await Promise.all([
        prisma.user.upsert({ where: { email: 'alex@example.com' }, update: { password: hashedPassword }, create: { name: 'Alex Morgan', email: 'alex@example.com', password: hashedPassword, role: client_1.Role.EMPLOYEE, departmentId: video.id } }),
        prisma.user.upsert({ where: { email: 'jamie@example.com' }, update: { password: hashedPassword, departmentId: dev.id, headedDepartments: { set: [{ id: dev.id }] } }, create: { name: 'Jamie Chen', email: 'jamie@example.com', password: hashedPassword, role: client_1.Role.DEPARTMENT_HEAD, departmentId: dev.id, headedDepartments: { connect: [{ id: dev.id }] } } }),
        prisma.user.upsert({ where: { email: 'priya@example.com' }, update: { password: hashedPassword }, create: { name: 'Priya Shah', email: 'priya@example.com', password: hashedPassword, role: client_1.Role.EMPLOYEE, departmentId: seo.id } }),
        prisma.user.upsert({ where: { email: 'sam@example.com' }, update: { password: hashedPassword }, create: { name: 'Sam Wilson', email: 'sam@example.com', password: hashedPassword, role: client_1.Role.ADMIN } }),
        prisma.user.upsert({ where: { email: 'hisham@gmail.com' }, update: { password: pass123456 }, create: { name: 'Hisham', email: 'hisham@gmail.com', password: pass123456, role: client_1.Role.ADMIN } }),
    ]);
    await prisma.task.deleteMany({ where: { title: { in: demoTitles } } });
    await prisma.task.createMany({
        data: [
            { title: demoTitles[0], description: 'Edit the new vlog and add captions.', status: client_1.TaskStatus.IN_PROGRESS, priority: client_1.TaskPriority.HIGH, assignedDepartmentId: video.id, assignedEmployeeId: alex.id, dueDate: new Date('2026-09-12') },
            { title: demoTitles[1], description: 'Resolve crash on the login screen.', status: client_1.TaskStatus.PENDING, priority: client_1.TaskPriority.URGENT, assignedDepartmentId: dev.id, assignedHeadId: jamie.id, dueDate: new Date('2026-09-18') },
            { title: demoTitles[2], description: 'Update meta tags and h1s on the home page.', status: client_1.TaskStatus.BLOCKED, priority: client_1.TaskPriority.MEDIUM, assignedDepartmentId: seo.id, assignedEmployeeId: priya.id, dueDate: new Date('2026-09-08') },
            { title: demoTitles[3], description: 'Draft a 1000-word post about the new release.', status: client_1.TaskStatus.IN_REVIEW, priority: client_1.TaskPriority.HIGH, assignedDepartmentId: content.id, assignedEmployeeId: sam.id, dueDate: new Date('2026-09-25') },
            { title: demoTitles[4], description: 'Create vector assets for the brand redesign.', status: client_1.TaskStatus.BACKLOG, priority: client_1.TaskPriority.MEDIUM, assignedDepartmentId: graphics.id, assignedEmployeeId: sam.id, dueDate: new Date('2026-10-01') },
        ]
    });
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
