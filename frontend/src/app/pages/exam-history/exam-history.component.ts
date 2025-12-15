import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ExamService } from '../../services/exam.service';
import { ExamRecord } from '../../models/exam-record.model';

@Component({
  selector: 'app-exam-history',
  templateUrl: './exam-history.component.html',
  styleUrls: ['./exam-history.component.scss']
})
export class ExamHistoryComponent implements OnInit {
  examRecords: ExamRecord[] = [];
  loading: boolean = true;
  error: string | null = null;
  
  // 新增：用户ID（临时，实际应从认证服务获取）
  userId: number = 1;

  constructor(
    private examService: ExamService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadExamRecords();
  }

  loadExamRecords(): void {
    this.loading = true;
    this.error = null;
    
    this.examService.getExamRecordsByUserId(this.userId).subscribe({
      next: (records) => {
        this.examRecords = records;
        this.loading = false;
      },
      error: (error) => {
        this.error = '加载考试记录失败';
        console.error('加载考试记录失败:', error);
        this.loading = false;
      }
    });
  }

  deleteExamRecord(examRecordId: number): void {
    if (confirm('确定要删除这条考试记录吗？')) {
      this.examService.deleteExamRecord(examRecordId).subscribe({
        next: () => {
          console.log('考试记录删除成功:', examRecordId);
          // 从列表中移除
          this.examRecords = this.examRecords.filter(record => record.id !== examRecordId);
        },
        error: (error) => {
          console.error('删除考试记录失败:', error);
          // 根据错误状态码提供更具体的错误信息
          if (error.status === 404) {
            alert('考试记录不存在或已被删除');
          } else if (error.status === 500) {
            alert('服务器内部错误，删除考试记录失败');
          } else {
            alert('删除考试记录失败: ' + (error.message || '未知错误'));
          }
        }
      });
    }
  }
  
  // 新增：跳转到考试详情页面
  viewExamDetail(examId: number | undefined): void {
    if (examId) {
      this.router.navigate(['/exam-detail', examId]);
    }
  }
  
  // 新增：返回主页
  goToHome(): void {
    this.router.navigate(['/home']);
  }
}