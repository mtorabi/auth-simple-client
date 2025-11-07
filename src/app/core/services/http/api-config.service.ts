import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiConfigService {
  private readonly apiUrl: string;

  constructor() {
    this.apiUrl = environment.apiUrl;
  }

  /**
   * returns the base API URL
   * @returns 
   */
  public getApiUrl(): string {
    return this.apiUrl;
  }

  /**
   * returns the full endpoint URL
   * @param path 
   * @returns 
   */
  public getEndpoint(path: string): string {
    return `${this.apiUrl}${path.startsWith('/') ? path : '/' + path}`;
  }
}
