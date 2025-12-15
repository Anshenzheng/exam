import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Problem } from '../models/problem.model';
import { User } from '../models/user.model';
import { ProblemDTO } from '../models/problem-dto.model';
import { UserDTO } from '../models/user-dto.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://192.168.1.20:8080/api/admin';

  constructor(private http: HttpClient) { }

  // 题目管理
  createProblem(problemDTO: ProblemDTO): Observable<Problem> {
    return this.http.post<Problem>(`${this.apiUrl}/problems`, problemDTO);
  }

  createProblems(problemDTOs: ProblemDTO[]): Observable<Problem[]> {
    return this.http.post<Problem[]>(`${this.apiUrl}/problems/batch`, problemDTOs);
  }

  updateProblem(id: number, problemDTO: ProblemDTO): Observable<Problem> {
    return this.http.put<Problem>(`${this.apiUrl}/problems/${id}`, problemDTO);
  }

  deleteProblem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/problems/${id}`);
  }

  getAllProblems(): Observable<Problem[]> {
    return this.http.get<Problem[]>(`${this.apiUrl}/problems`);
  }

  // 用户管理
  createUser(userDTO: UserDTO): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, userDTO);
  }

  updateUser(id: number, userDTO: UserDTO): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${id}`, userDTO);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${id}`);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }
}