import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';
import { Problem } from '../models/problem.model';

@Injectable({
  providedIn: 'root'
})
export class ProblemService {
  private apiUrl = 'http://192.168.1.20:8080/api/problems'; // 更改为192.168.1.20

  constructor(private http: HttpClient) { }

  getAllProblems(): Observable<Problem[]> {
    return this.http.get<Problem[]>(this.apiUrl);
  }

  getProblemById(id: number): Observable<Problem> {
    return this.http.get<Problem>(`${this.apiUrl}/${id}`);
  }

  getProblemsByType(type: string): Observable<Problem[]> {
    return this.http.get<Problem[]>(`${this.apiUrl}/type/${type}`);
  }

  getRandomProblems(limit: number = 10): Observable<Problem[]> {
    return this.http.get<Problem[]>(`${this.apiUrl}/random?limit=${limit}`);
  }

  getProblemsByTag(tag: string, limit: number = 10): Observable<Problem[]> {
    return this.http.get<Problem[]>(`${this.apiUrl}/tag/${tag}?limit=${limit}`);
  }
  
  // 新增：获取所有题目标签
  getAllTags(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/tags`);
  }
  
  // 新增：根据ID数组获取多个题目详情
  getProblemsByIds(ids: number[]): Observable<Problem[]> {
    // 使用forkJoin并行获取多个题目
    const requests = ids.map(id => this.getProblemById(id));
    return forkJoin(requests).pipe(
      map(problems => {
        // 按照请求顺序返回题目
        return problems;
      })
    );
  }
  
  // 新增：获取AI智能解析
  getAiAnalysis(problemId: number): Observable<string> {
    return this.http.get<string>(`${this.apiUrl}/${problemId}/ai-analysis`);
  }
}