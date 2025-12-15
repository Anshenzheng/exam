import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WrongProblem } from '../models/wrong-problem.model';

@Injectable({
  providedIn: 'root'
})
export class WrongProblemService {
  private apiUrl = 'http://192.168.1.20:8080/api/wrong-problems';

  constructor(private http: HttpClient) { }

  getWrongProblems(): Observable<WrongProblem[]> {
    return this.http.get<WrongProblem[]>(this.apiUrl);
  }

  getWrongProblemsByUserId(userId: number): Observable<WrongProblem[]> {
    return this.http.get<WrongProblem[]>(`${this.apiUrl}/user/${userId}`);
  }

  addWrongProblem(userId: number, problemId: number, userAnswer: string): Observable<WrongProblem> {
    // 使用查询参数而不是JSON对象
    return this.http.post<WrongProblem>(this.apiUrl, null, {
      params: {
        userId: userId.toString(),
        problemId: problemId.toString(),
        userAnswer: userAnswer
      }
    });
  }

  removeWrongProblem(userId: number, problemId: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl, {
      params: { userId: userId.toString(), problemId: problemId.toString() }
    });
  }

  removeAllWrongProblems(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/user/${userId}`);
  }
}