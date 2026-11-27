import { AuthService } from './auth.service.js';
import { register, login } from './dto/create-auth.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(payload: register): Promise<{
        success: boolean;
        message: string;
        accessToken: string;
    }>;
    login(payload: login): Promise<{
        success: boolean;
        message: string;
        accessToke: string;
    }>;
}
