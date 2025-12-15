import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AiAnalysis {
  id?: number;
  problemId: number;
  userId: number;
  content: string;
  aiModel?: string;
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  createTime?: Date;
  updateTime?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AiAnalysisService {
  private apiUrl = `${environment.apiUrl}/ai-analysis`;

  constructor(private http: HttpClient) { }

  /**
   * 获取或生成AI解析
   */
  getOrGenerateAnalysis(problemId: number, userId: number): Observable<AiAnalysis> {
    return this.http.get<AiAnalysis>(`${this.apiUrl}/problem/${problemId}/user/${userId}`);
  }

  /**
   * 生成新的AI解析（强制重新生成）
   */
  generateAnalysis(problemId: number, userId: number): Observable<AiAnalysis> {
    return this.http.post<AiAnalysis>(`${this.apiUrl}/generate`, null, {
      params: {
        problemId: problemId.toString(),
        userId: userId.toString()
      }
    });
  }

  /**
   * 根据题目ID获取AI解析
   */
  getAnalysisByProblemId(problemId: number, userId: number): Observable<AiAnalysis> {
    return this.http.get<AiAnalysis>(`${this.apiUrl}/problem/${problemId}`, {
      params: {
        userId: userId.toString()
      }
    });
  }

  /**
   * 获取用户的所有AI解析
   */
  getUserAnalyses(userId: number): Observable<AiAnalysis[]> {
    return this.http.get<AiAnalysis[]>(`${this.apiUrl}/user/${userId}`);
  }

  /**
   * 删除AI解析
   */
  deleteAnalysis(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}