import { AuthService } from "../../../auth.service";
import { HttpService } from "../../http.service";

export abstract class AuthenticatedApiEndpoints {
    public constructor(
        protected readonly http: HttpService,
        protected readonly authService: AuthService
    ) { }
    /**
       * Get authentication headers with JWT token
       * @returns Headers object with Authorization bearer token
       */
    protected getAuthHeaders(): { [key: string]: string } {
        const token = this.authService.token;
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    }
}