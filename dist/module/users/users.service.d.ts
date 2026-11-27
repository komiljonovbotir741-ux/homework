import { PrismaService } from "../../core/database/prisma.service.js";
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    GetAllUsers(): Promise<{
        success: boolean;
        data: {
            id: number;
            fullname: string;
            email: string;
            password: string;
            role: string;
        }[];
    }>;
}
