import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExamService } from '../../services/exam.service';
import { ProblemService } from '../../services/problem.service';
import { ExamRecord } from '../../models/exam-record.model';
import { Problem } from '../../models/problem.model';

@Component({
  selector: 'app-exam-detail',
  templateUrl: './exam-detail.component.html',
  styleUrls: ['./exam-detail.component.scss']
})
export class ExamDetailComponent implements OnInit {
  examRecord: ExamRecord | null = null;
  problems: Problem[] = [];
  userAnswers: string[] = []; // 存储用户答案
  loading: boolean = true;
  error: string | null = null;
  
  // 用于控制解析显示的Map
  showAnalysis: Map<number, boolean> = new Map();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private examService: ExamService,
    private problemService: ProblemService
  ) { }

  ngOnInit(): void {
    const examId = Number(this.route.snapshot.paramMap.get('id'));
    if (examId) {
      this.loadExamDetail(examId);
    } else {
      this.error = '无效的考试ID';
      this.loading = false;
    }
  }

  loadExamDetail(examId: number): void {
    this.loading = true;
    this.error = null;
    
    // 获取考试记录
    this.examService.getExamRecord(examId).subscribe({
      next: (record) => {
        this.examRecord = record;
        
        // 解析用户答案
        if (record.userAnswers) {
          try {
            this.userAnswers = JSON.parse(record.userAnswers);
          } catch (e) {
            console.error('解析用户答案失败:', e);
            this.userAnswers = [];
          }
        } else {
          this.userAnswers = [];
        }
        
        // 解析题目ID并获取题目详情
        try {
          const questionIds: number[] = JSON.parse(record.questionIds);
          if (questionIds && questionIds.length > 0) {
            this.problemService.getProblemsByIds(questionIds).subscribe({
              next: (problems: Problem[]) => {
                this.problems = problems;
                this.loading = false;
                
                // 初始化解析显示状态
                this.problems.forEach(problem => {
                  this.showAnalysis.set(problem.id!, false);
                });
              },
              error: (error: any) => {
                this.error = '加载题目详情失败';
                console.error('加载题目详情失败:', error);
                this.loading = false;
              }
            });
          } else {
            this.loading = false;
          }
        } catch (e) {
          this.error = '解析题目ID失败';
          console.error('解析题目ID失败:', e);
          this.loading = false;
        }
      },
      error: (error: any) => {
        this.error = '加载考试记录失败';
        console.error('加载考试记录失败:', error);
        this.loading = false;
      }
    });
  }

  // 切换解析显示状态
  toggleAnalysis(problemId: number): void {
    const currentStatus = this.showAnalysis.get(problemId) || false;
    this.showAnalysis.set(problemId, !currentStatus);
  }

  // 获取解析显示状态
  isAnalysisVisible(problemId: number): boolean {
    return this.showAnalysis.get(problemId) || false;
  }

  // 获取选项
  getOptions(problem: Problem): { key: string, text: string }[] {
    if (!problem || !problem.options) return [];
    
    try {
      const options = JSON.parse(problem.options);
      return Object.keys(options).map(key => ({
        key: key,
        text: options[key]
      }));
    } catch (e) {
      console.error('解析选项失败:', e);
      return [];
    }
  }

  // 获取用户答案
  getUserAnswer(index: number): string {
    if (index < this.userAnswers.length) {
      return this.userAnswers[index];
    }
    return '';
  }

  // 检查答案是否正确
  isCorrect(problem: Problem, userAnswer: string): boolean {
    if (problem.type === 'single') {
      return userAnswer === problem.answer;
    } else {
      const userAnswers = userAnswer.split('').sort().join('');
      const correctAnswers = problem.answer.split('').sort().join('');
      return userAnswers === correctAnswers;
    }
  }

  // 返回考试历史页面
  goBack(): void {
    this.router.navigate(['/exam-history']);
  }
}