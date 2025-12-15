import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LeaderboardService {
  private apiUrl = 'http://192.168.1.20:8080/api/leaderboard';

  constructor(private http: HttpClient) { }

  getOverallLeaderboard(limit: number = 10): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/overall?limit=${limit}`);
  }

  getLeaderboardByTag(tag: string, limit: number = 10): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tag/${tag}?limit=${limit}`);
  }
}