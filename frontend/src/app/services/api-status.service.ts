import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ApiStatus {
  service: string;
  status: string;
  timestamp: string;
  runtime: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiStatusService {
  private readonly apiUrl = '/api/health';

  constructor(private readonly http: HttpClient) {}

  getStatus(): Observable<ApiStatus> {
    return this.http.get<ApiStatus>(this.apiUrl);
  }
}