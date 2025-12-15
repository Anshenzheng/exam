import { Component, OnInit } from '@angular/core';
import { StatisticsService } from '../../services/statistics.service';
import { ExamStatistics } from '../../models/exam-statistics.model';

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent implements OnInit {
  userStatistics: ExamStatistics = {};
  overallStatistics: ExamStatistics = {};
  userId = 1; // 临时用户ID，实际应从认证服务获取

  constructor(private statisticsService: StatisticsService) { }

  ngOnInit(): void {
    this.loadUserStatistics();
    this.loadOverallStatistics();
  }

  loadUserStatistics(): void {
    this.statisticsService.getUserStatistics(this.userId).subscribe({
      next: (data: ExamStatistics) => {
        this.userStatistics = data;
      },
      error: (error: any) => {
        console.error('加载用户统计失败:', error);
      }
    });
  }

  loadOverallStatistics(): void {
    this.statisticsService.getOverallStatistics().subscribe({
      next: (data: ExamStatistics) => {
        this.overallStatistics = data;
      },
      error: (error: any) => {
        console.error('加载整体统计失败:', error);
      }
    });
  }
}