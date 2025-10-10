import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiAdapter {
  private readonly API_BASE_URL: string;

  constructor(private readonly httpClient: HttpClient) {
    this.API_BASE_URL = environment.apiBaseUrl;
  }

  private buildUrl(route: string) {
    return this.API_BASE_URL + route;
  }

  get<T>(route: string, options: Record<string, unknown> = {}): Observable<T> {
    return this.httpClient.get<T>(this.buildUrl(route), options);
  }

  post<T>(
    route: string,
    body: unknown = {},
    options: Record<string, unknown> = {}
  ): Observable<T> {
    return this.httpClient.post<T>(this.buildUrl(route), body, options);
  }

  patch<T>(
    route: string,
    body: unknown = {},
    options: Record<string, unknown> = {}
  ) {
    return this.httpClient.patch<T>(this.buildUrl(route), body, options);
  }

  delete<T>(
    route: string,
    body: unknown = {},
    options: Record<string, unknown> = {}
  ): Observable<T> {
    return this.httpClient.delete<T>(this.buildUrl(route), {
      body,
      ...options,
    });
  }
}
