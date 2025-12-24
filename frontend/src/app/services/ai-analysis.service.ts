import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Problem } from '../models/problem.model';

@Injectable({
  providedIn: 'root'
})
export class AiAnalysisService {
  private apiUrl = 'http://localhost:8080/api/ai';

  constructor(private http: HttpClient) { }

  getAiAnalysis(problem: Problem): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/analysis`, problem);
  }
}
