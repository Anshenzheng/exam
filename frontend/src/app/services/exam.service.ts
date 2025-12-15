import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExamRecord } from '../models/exam-record.model';
import { Problem } from '../models/problem.model';

@Injectable({
  providedIn: 'root'
})
export class ExamService {
  private apiUrl = 'http://192.168.1.20:8080/api/exams'; // 更改为主机名192.168.1.20

  constructor(private http: HttpClient) { }

  createExam(userId: number, title: string, questionIds: number[], duration: number): Observable<ExamRecord> {
    return this.http.post<ExamRecord>(this.apiUrl, questionIds, {
      params: { userId: userId.toString(), title, duration: duration.toString() }
    });
  }

  startExam(examId: number): Observable<ExamRecord> {
    return this.http.post<ExamRecord>(`${this.apiUrl}/${examId}/start`, {});
  }

  endExam(examId: number): Observable<ExamRecord> {
    return this.http.post<ExamRecord>(`${this.apiUrl}/${examId}/end`, {});
  }

  // 新增方法：结束考试并传递用户答案以计算分数
  endExamWithResults(examId: number, userAnswers: string[]): Observable<ExamRecord> {
    return this.http.post<ExamRecord>(`${this.apiUrl}/${examId}/end-with-results`, userAnswers);
  }

  getExamProblems(examId: number): Observable<Problem[]> {
    return this.http.get<Problem[]>(`${this.apiUrl}/${examId}/problems`);
  }

  getExamRecord(examId: number): Observable<ExamRecord> {
    return this.http.get<ExamRecord>(`${this.apiUrl}/${examId}`);
  }

  getExamRecordsByUserId(userId: number): Observable<ExamRecord[]> {
    return this.http.get<ExamRecord[]>(`${this.apiUrl}/user/${userId}`);
  }
  
  // 新增方法：删除考试记录
  deleteExamRecord(examId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${examId}`);
  }
  
  // 新增方法：保存用户答案
  saveUserAnswers(examId: number, userAnswers: string[]): Observable<ExamRecord> {
    return this.http.post<ExamRecord>(`${this.apiUrl}/${examId}/user-answers`, userAnswers);
  }
}