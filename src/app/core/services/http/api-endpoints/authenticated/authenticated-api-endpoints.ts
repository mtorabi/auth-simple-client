import { HttpService } from "../../http.service";

const TOKEN_STORAGE_KEY = 'deskbird_auth_token';

export abstract class AuthenticatedApiEndpoints {
    public constructor(
        protected readonly http: HttpService
    ) { }
    /**
       * Get authentication headers with JWT token
       * @returns Headers object with Authorization bearer token
       */
    protected getAuthHeaders(): { [key: string]: string } {
        const token = localStorage.getItem(TOKEN_STORAGE_KEY);
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    }
}