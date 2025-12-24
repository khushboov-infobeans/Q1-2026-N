import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(body: any): Promise<Partial<import("../users/user.entity").User> & import("../users/user.entity").User>;
    login(body: any): Promise<{
        token: string;
    }>;
}
