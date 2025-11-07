import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, tap } from "rxjs";
import { LoginResponse, UserProfile } from "../models/auth.model";
import { AuthApiEndpointsService } from "./http/api-endpoints/auth-api-endpoints.service";

const LOCAL_STORAGE_KEY = 'deskbird_auth';
const TOKEN_STORAGE_KEY = LOCAL_STORAGE_KEY + '_token';
const REFRESH_TOKEN_STORAGE_KEY = LOCAL_STORAGE_KEY + '_refresh_token'; 

/**
 * Authentication service for managing user authentication state
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
    private currentUserSubject = new BehaviorSubject<UserProfile | null>(null);

    currentUser$ = this.currentUserSubject.asObservable();

    constructor(private readonly authEndpoints: AuthApiEndpointsService) {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (raw && raw !== 'undefined') {
            try {
                this.currentUserSubject.next(JSON.parse(raw));
            } catch (error) {
                console.error('Failed to parse stored user data:', error);
                localStorage.removeItem(LOCAL_STORAGE_KEY);
            }
        }
    }

    /**
     * login user with email and password and store tokens and user data
     * @param email 
     * @param password 
     * @returns 
     */
    public login(email: string, password: string): Observable<LoginResponse> {
        return this.authEndpoints.login({ email, password })
            .pipe(tap(res => {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(res.user));
                localStorage.setItem(TOKEN_STORAGE_KEY, res.access_token);
                localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, res.refresh_token);
                this.currentUserSubject.next(res.user);
            }));
    }

    /**
     * logout current user and clear stored data
     */
    public logout() {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
        this.currentUserSubject.next(null);
    }

    public get token() { return localStorage.getItem(TOKEN_STORAGE_KEY); }
    public get refreshToken() { return localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY); }
    public get currentUser() { return this.currentUserSubject.value; }
    public isAdmin() { return !!this.currentUserSubject.value && this.currentUserSubject.value.role === 'admin'; }
}