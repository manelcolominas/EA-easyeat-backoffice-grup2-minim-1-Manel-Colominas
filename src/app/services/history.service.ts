import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IHistory } from '../models/history.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class HistoryService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createHistory(data: Partial<IHistory>): Observable<IHistory> {
    return this.http.post<IHistory>(`${this.baseUrl}/historys`, data);
  }

  getHistoryById(historyId: string): Observable<IHistory> {
    return this.http.get<IHistory>(
      `${this.baseUrl}/historys/${historyId}`
    );
  }

  getHistorys(): Observable<IHistory[]> {
    return this.http.get<IHistory[]>(
      `${this.baseUrl}/historys`
    );
  }

  hardDeleteHistory(historyId: string): Observable<IHistory> {
    return this.http.delete<IHistory>(
      `${this.baseUrl}/historys/${historyId}`
    );
  }
}
