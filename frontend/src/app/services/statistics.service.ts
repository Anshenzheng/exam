import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExamStatistics } from '../models/exam-statistics.model';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {
  private apiUrl = 'http://192.168.1.20:8080/api/statistics';

  constructor(private http: HttpClient) { }

  getExamStatistics(): Observable<ExamStatistics> {
    return this.http.get<ExamStatistics>(this.apiUrl);
  }

  getUserStatistics(userId: number): Observable<ExamStatistics> {
    return this.http.get<ExamStatistics>(`${this.apiUrl}/user/${userId}`);
  }

  getOverallStatistics(): Observable<ExamStatistics> {
    return this.http.get<ExamStatistics>(`${this.apiUrl}/overall`);
  }
}