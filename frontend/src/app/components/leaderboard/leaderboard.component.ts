import { Component, OnInit } from '@angular/core';
import { LeaderboardService } from '../../services/leaderboard.service';

@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.component.html',
  styleUrls: ['./leaderboard.component.scss']
})
export class LeaderboardComponent implements OnInit {
  overallLeaderboard: any[] = [];
  tagLeaderboard: any[] = [];
  selectedTag = '';
  tags: string[] = ['Java', '网络', '数学', '语文', '英语'];
  limit = 10;

  constructor(private leaderboardService: LeaderboardService) { }

  ngOnInit(): void {
    this.loadOverallLeaderboard();
  }

  loadOverallLeaderboard(): void {
    this.leaderboardService.getOverallLeaderboard(this.limit).subscribe({
      next: (data) => {
        this.overallLeaderboard = data;
      },
      error: (error) => {
        console.error('加载总排行榜失败:', error);
      }
    });
  }

  loadTagLeaderboard(): void {
    if (this.selectedTag) {
      this.leaderboardService.getLeaderboardByTag(this.selectedTag, this.limit).subscribe({
        next: (data) => {
          this.tagLeaderboard = data;
        },
        error: (error) => {
          console.error('加载标签排行榜失败:', error);
        }
      });
    }
  }

  onTagChange(): void {
    this.loadTagLeaderboard();
  }
}