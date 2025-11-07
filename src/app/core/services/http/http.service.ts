import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable, map } from 'rxjs';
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

@Injectable({ providedIn: 'root' })
export class HttpService {
  constructor(
    private readonly http: HttpClient,
    private readonly apiConfig: ApiConfigService
  ) {}

  /**
   * Make a GET request to the API
   * @param endpoint - API endpoint path (e.g., '/users', '/auth/login')
   * @param options - Optional HTTP options
   */
  public get<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.http.get<T>(this.apiConfig.getEndpoint(endpoint), options).pipe(
      map((response) => this.parseResponse(response))
    );
  }

  /**
   * Make a POST request to the API
   * @param endpoint - API endpoint path
   * @param body - Request body
   * @param options - Optional HTTP options
   */
  public post<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.http.post<T>(this.apiConfig.getEndpoint(endpoint), body, options).pipe(
      map((response) => this.parseResponse(response))
    );
  }

  /**
   * Make a PUT request to the API
   * @param endpoint - API endpoint path
   * @param body - Request body
   * @param options - Optional HTTP options
   */
  public put<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.http.put<T>(this.apiConfig.getEndpoint(endpoint), body, options).pipe(
      map((response) => this.parseResponse(response))
    );
  }

  /**
   * Make a PATCH request to the API
   * @param endpoint - API endpoint path
   * @param body - Request body
   * @param options - Optional HTTP options
   */
  public patch<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.http.patch<T>(this.apiConfig.getEndpoint(endpoint), body, options).pipe(
      map((response) => this.parseResponse(response))
    );
  }

  /**
   * Make a DELETE request to the API
   * @param endpoint - API endpoint path
   * @param options - Optional HTTP options
   */
  public delete<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.http.delete<T>(this.apiConfig.getEndpoint(endpoint), options).pipe(
      map((response) => this.parseResponse(response))
    );
  }

  private parseResponse<T>(response: any): T {
    if (response === null || response === undefined) {
      throw new Error('Response is null or undefined');
    }
    if (typeof response !== 'object') {
      throw new Error('Response is not an object');
    }
    if(response.success === false) {
      throw new Error(response.message || 'API request failed');
    }
    if (!('data' in response)) {
      throw new Error('Response does not contain data property');
    }
    return response.data as T;
  }
}
