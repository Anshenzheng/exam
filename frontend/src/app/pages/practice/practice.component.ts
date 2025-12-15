import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProblemService } from '../../services/problem.service';
import { WrongProblemService } from '../../services/wrong-problem.service';
import { ExamService } from '../../services/exam.service';
import { Problem } from '../../models/problem.model';
import { ExamResult, ExamDetail } from '../../models/exam-result.model';

@Component({
  selector: 'app-practice',
  templateUrl: './practice.component.html',
  styleUrls: ['./practice.component.scss']
})
export class PracticeComponent implements OnInit {
  problems: Problem[] = [];
  currentIndex: number = 0;
  problem: Problem | undefined;
  examMode: string = '';
  examRecordId: number | null = null;
  examResults: ExamResult = { total: 0, correct: 0, wrong: 0, score: 0, details: [] };
  examFinished: boolean = false;
  showAnalysis: boolean[] = [];
  answeredQuestions: boolean[] = []; // 新增：记录已答题状态
  userId: number = 1; // 临时用户ID，实际应从认证服务获取
  
  // 新增：考试相关属性
  examTitle: string = '模拟考试';
  examDuration: number = 60; // 考试时长（分钟）
  timeLeft: number = 0; // 剩余时间（秒）
  timer: any;
  examStarted: boolean = false;
  
  // 新增：分页相关属性
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  
  // 新增：题目导航相关属性
  indicatorStart: number = 0;
  indicatorEnd: number = 0;
  indicatorRange: number = 10; // 导航指示器显示的题目数量

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private problemService: ProblemService,
    private wrongProblemService: WrongProblemService,
    private examService: ExamService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.examMode = params['mode'] || 'practice';
      this.examRecordId = params['examRecordId'] ? Number(params['examRecordId']) : null;
      
      switch (this.examMode) {
        case 'sequential':
          this.loadSequentialProblems();
          break;
        case 'random':
          this.loadRandomProblems(10);
          break;
        case 'tag':
          const tag = params['tag'] || '';
          this.loadProblemsByTag(tag, 10);
          break;
        case 'exam':
          // 如果是考试模式，但没有examRecordId，说明是从主页进入的考试模式
          // 这种情况下应该重定向到考试组件
          this.router.navigate(['/exam']);
          break;
        default:
          this.loadRandomProblems(10);
      }
    });
  }

  loadSequentialProblems(): void {
    this.problemService.getAllProblems().subscribe({
      next: (data: Problem[]) => {
        this.problems = data;
        this.initializeProblemNavigation();
      },
      error: (error: any) => {
        console.error('加载题目失败:', error);
      }
    });
  }

  loadRandomProblems(limit: number): void {
    this.problemService.getRandomProblems(limit).subscribe({
      next: (data: Problem[]) => {
        this.problems = data;
        this.initializeProblemNavigation();
      },
      error: (error: any) => {
        console.error('加载题目失败:', error);
      }
    });
  }

  loadProblemsByTag(tag: string, limit: number): void {
    this.problemService.getProblemsByTag(tag, limit).subscribe({
      next: (data: Problem[]) => {
        this.problems = data;
        this.initializeProblemNavigation();
      },
      error: (error: any) => {
        console.error('加载题目失败:', error);
      }
    });
  }

  initializeProblemNavigation(): void {
    if (this.problems.length > 0) {
      this.problem = this.problems[0];
      this.currentIndex = 0;
      // 初始化答题状态数组
      this.answeredQuestions = new Array(this.problems.length).fill(false);
      this.updatePagination();
      this.updateIndicatorRange();
    }
  }

  // 新增：更新分页信息
  updatePagination(): void {
    this.totalPages = Math.ceil(this.problems.length / this.itemsPerPage);
    // 确保当前页不超过总页数
    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    }
    // 确保当前页至少为1
    if (this.currentPage < 1) {
      this.currentPage = 1;
    }
  }

  // 新增：更新题目导航指示器范围
  updateIndicatorRange(): void {
    const start = Math.floor(this.currentIndex / this.indicatorRange) * this.indicatorRange;
    this.indicatorStart = start;
    this.indicatorEnd = Math.min(start + this.indicatorRange, this.problems.length);
  }

  // 新增：向前滚动题目指示器
  scrollIndicatorsForward(): void {
    const newStart = this.indicatorStart + this.indicatorRange;
    if (newStart < this.problems.length) {
      this.indicatorStart = newStart;
      this.indicatorEnd = Math.min(newStart + this.indicatorRange, this.problems.length);
    }
  }

  // 新增：向后滚动题目指示器
  scrollIndicatorsBackward(): void {
    const newStart = this.indicatorStart - this.indicatorRange;
    if (newStart >= 0) {
      this.indicatorStart = newStart;
      this.indicatorEnd = newStart + this.indicatorRange;
    }
  }

  // 新增：切换到指定题目
  goToProblem(index: number): void {
    if (index >= 0 && index < this.problems.length) {
      this.currentIndex = index;
      this.problem = this.problems[index];
      this.updateIndicatorRange();
    }
  }

  // 新增：获取当前页的题目
  getCurrentPageProblems(): Problem[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.problems.slice(startIndex, endIndex);
  }

  // 新增：切换页面
  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  // 新增：获取页码数组
  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisiblePages = 5; // 最多显示5个页码
    
    let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = startPage + maxVisiblePages - 1;
    
    if (endPage > this.totalPages) {
      endPage = this.totalPages;
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  submitAnswer(answer: string, isCorrect: boolean): void {
    // 创建考试详情对象
    const detail: ExamDetail = {
      problemId: this.problem?.id || 0,
      userAnswer: answer,
      correctAnswer: this.problem?.answer || '',
      isCorrect: isCorrect
    };
    
    // 更新考试结果
    this.examResults.details.push(detail);
    if (isCorrect) {
      this.examResults.correct++;
    } else {
      this.examResults.wrong++;
    }
    
    // 标记当前题目为已答
    this.answeredQuestions[this.currentIndex] = true;
    console.log(`题目 ${this.currentIndex + 1} 已标记为已答，当前答题状态:`, this.answeredQuestions);
    
    // 如果是练习模式且答案错误，将题目加入错题集
    if (!isCorrect && this.problem && (this.examMode === 'practice' || this.examMode === 'sequential' || this.examMode === 'random' || this.examMode === 'tag')) {
      console.log('准备添加错题，参数:', {
        userId: this.userId,
        problemId: this.problem.id,
        userAnswer: answer
      });
      
      this.wrongProblemService.addWrongProblem(this.userId, this.problem.id!, answer).subscribe({
        next: (wrongProblem) => {
          console.log('错题已添加到错题集:', wrongProblem);
        },
        error: (error) => {
          console.error('添加错题失败:', error);
        }
      });
    }
    
    console.log('答案提交结果:', detail);
  }

  // 新增：切换解析显示状态
  toggleAnalysis(index: number): void {
    this.showAnalysis[index] = !this.showAnalysis[index];
  }

  finishExam(): void {
    this.examResults.total = this.problems.length;
    // 本地计算分数用于显示
    this.examResults.score = Math.round((this.examResults.correct / this.examResults.total) * 100);
    this.examFinished = true;
    
    // 初始化解析显示状态数组
    this.showAnalysis = new Array(this.problems.length).fill(false);
    
    // 将错题加入错题库
    this.addWrongProblemsToCollection();
    
    // 如果有考试记录ID，则调用后端接口结束考试并计算分数
    if (this.examRecordId) {
      // 提取用户答案列表
      const userAnswers = this.examResults.details.map((detail: ExamDetail) => detail.userAnswer);
      
      this.examService.endExamWithResults(this.examRecordId, userAnswers).subscribe({
        next: (examRecord) => {
          console.log('考试结束，服务器返回的分数:', examRecord.score);
          // 使用服务器返回的分数更新显示
          this.examResults.score = examRecord.score || 0;
        },
        error: (error) => {
          console.error('结束考试失败:', error);
          // 即使服务器计算失败，也使用本地计算的分数
        }
      });
    }
    
    console.log('考试完成，结果:', this.examResults);
  }

  addWrongProblemsToCollection(): void {
    this.examResults.details.forEach((detail: ExamDetail) => {
      if (!detail.isCorrect) {
        this.wrongProblemService.addWrongProblem(this.userId, detail.problemId, detail.userAnswer).subscribe({
          next: (wrongProblem) => {
            console.log('错题已添加到错题集:', wrongProblem);
          },
          error: (error) => {
            console.error('添加错题失败:', error);
          }
        });
      }
    });
  }

  restartExam(): void {
    this.examFinished = false;
    this.currentIndex = 0;
    this.problem = this.problems[0];
    this.examResults = { total: 0, correct: 0, wrong: 0, score: 0, details: [] };
    this.showAnalysis = [];
    this.answeredQuestions = new Array(this.problems.length).fill(false);
    this.updateIndicatorRange();
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }
}