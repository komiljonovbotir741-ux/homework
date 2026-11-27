import { UsersService } from "./users.service.js";
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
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
