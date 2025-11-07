import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiConfigService } from './api-config.service';

interface HttpOptions {
  headers?: any;
  context?: HttpContext;
  observe?: 'body';
  params?: any;
  reportProgress?: boolean;
  responseType?: 'json';
  withCredentials?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private http = inject(HttpClient);
  private apiConfig = inject(ApiConfigService);

  /**
   * Make a GET request to the API
   * @param endpoint - API endpoint path (e.g., '/users', '/auth/login')
   * @param options - Optional HTTP options
   */
  get<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.http.get<T>(this.apiConfig.getEndpoint(endpoint), options);
  }

  /**
   * Make a POST request to the API
   * @param endpoint - API endpoint path
   * @param body - Request body
   * @param options - Optional HTTP options
   */
  post<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.http.post<T>(this.apiConfig.getEndpoint(endpoint), body, options);
  }

  /**
   * Make a PUT request to the API
   * @param endpoint - API endpoint path
   * @param body - Request body
   * @param options - Optional HTTP options
   */
  put<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.http.put<T>(this.apiConfig.getEndpoint(endpoint), body, options);
  }

  /**
   * Make a PATCH request to the API
   * @param endpoint - API endpoint path
   * @param body - Request body
   * @param options - Optional HTTP options
   */
  patch<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.http.patch<T>(this.apiConfig.getEndpoint(endpoint), body, options);
  }

  /**
   * Make a DELETE request to the API
   * @param endpoint - API endpoint path
   * @param options - Optional HTTP options
   */
  delete<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.http.delete<T>(this.apiConfig.getEndpoint(endpoint), options);
  }
}
