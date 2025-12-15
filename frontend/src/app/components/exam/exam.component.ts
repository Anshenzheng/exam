import { Component, OnInit } from '@angular/core';
import { ExamService } from '../../services/exam.service';
import { ProblemService } from '../../services/problem.service';
import { Problem } from '../../models/problem.model';
import { ExamRecord } from '../../models/exam-record.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-exam',
  templateUrl: './exam.component.html',
  styleUrls: ['./exam.component.scss']
})
export class ExamComponent implements OnInit {
  examRecord: ExamRecord | null = null;
  problems: Problem[] = [];
  currentProblemIndex = 0;
  userAnswers: Map<number, string> = new Map();
  examStarted = false;
  examEnded = false;
  timeLeft = 0;
  timer: any;
  userId = 1;
  examTitle = '模拟考试';
  examDuration = 60;
  
  problemCount = 10;
  loadingProblems = false; // 新增：标记是否正在加载题目

  constructor(
    private examService: ExamService,
    private problemService: ProblemService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadRandomProblems(this.problemCount);
  }

  // 新增：当题目数量改变时自动重新加载题目
  onProblemCountChange(): void {
    if (this.problemCount > 0) {
      this.loadRandomProblems(this.problemCount);
    }
  }

  loadRandomProblems(count: number): void {
    this.loadingProblems = true;
    this.problemService.getRandomProblems(count).subscribe({
      next: (data) => {
        this.problems = data;
        this.loadingProblems = false;
      },
      error: (error) => {
        console.error('加载题目失败:', error);
        this.loadingProblems = false;
      }
    });
  }

  startExam(): void {
    if (this.problems.length === 0) return;
    
    // 创建考试记录
    const problemIds = this.problems.map(p => p.id!);
    this.examService.createExam(this.userId, this.examTitle, problemIds, this.examDuration).subscribe({
      next: (examRecord) => {
        this.examRecord = examRecord;
        this.examStarted = true;
        this.currentProblemIndex = 0;
        this.userAnswers.clear();
        this.timeLeft = this.examDuration * 60;
        this.startTimer();
        // 不再跳转到练习页面，而是在当前页面进行考试
      },
      error: (error) => {
        console.error('创建考试失败:', error);
      }
    });
  }

  startTimer(): void {
    this.timer = setInterval(() => {
      this.timeLeft--;
      if (this.timeLeft <= 0) {
        this.endExam();
      }
    }, 1000);
  }

  stopTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  endExam(): void {
    this.stopTimer();
    this.examEnded = true;
    
    if (this.examRecord) {
      // 结束考试并传递用户答案以计算分数
      const userAnswers: string[] = [];
      // 按题目顺序收集用户答案
      this.problems.forEach(problem => {
        const answer = this.userAnswers.get(problem.id!) || '';
        userAnswers.push(answer);
      });
      
      const examRecordId = this.examRecord.id;
      if (examRecordId) {
        // 先保存用户答案，再结束考试
        this.examService.saveUserAnswers(examRecordId, userAnswers).subscribe({
          next: (examRecord) => {
            console.log('用户答案保存成功');
            // 保存成功后再结束考试
            this.examService.endExamWithResults(examRecordId, userAnswers).subscribe({
              next: (examRecord) => {
                this.examRecord = examRecord;
              },
              error: (error) => {
                console.error('结束考试失败:', error);
              }
            });
          },
          error: (error) => {
            console.error('保存用户答案失败:', error);
            // 即使保存失败也尝试结束考试
            this.examService.endExamWithResults(examRecordId, userAnswers).subscribe({
              next: (examRecord) => {
                this.examRecord = examRecord;
              },
              error: (error) => {
                console.error('结束考试失败:', error);
              }
            });
          }
        });
      }
    }
  }

  goToHome(): void {
    this.router.navigate(['/home']);
  }
  
  getCurrentProblem(): Problem | undefined {
    return this.problems[this.currentProblemIndex];
  }

  selectOption(optionKey: string): void {
    if (!this.examStarted || this.examEnded) return;
    
    const currentProblem = this.getCurrentProblem();
    if (!currentProblem) return;
    
    if (currentProblem.type === 'single') {
      this.userAnswers.set(currentProblem.id!, optionKey);
    } else {
      let currentAnswer = this.userAnswers.get(currentProblem.id!) || '';
      if (currentAnswer.includes(optionKey)) {
        currentAnswer = currentAnswer.replace(optionKey, '');
      } else {
        currentAnswer += optionKey;
      }
      currentAnswer = currentAnswer.split('').sort().join('');
      this.userAnswers.set(currentProblem.id!, currentAnswer);
    }
    
    // 触发视图更新 - 创建新的Map实例以确保Angular检测到变化
    this.userAnswers = new Map(this.userAnswers);
  }

  isSelected(optionKey: string): boolean {
    const currentProblem = this.getCurrentProblem();
    if (!currentProblem) return false;
    
    const userAnswer = this.userAnswers.get(currentProblem.id!) || '';
    return userAnswer.includes(optionKey);
  }

  goToNextProblem(): void {
    if (this.currentProblemIndex < this.problems.length - 1) {
      this.currentProblemIndex++;
    }
  }

  goToPreviousProblem(): void {
    if (this.currentProblemIndex > 0) {
      this.currentProblemIndex--;
    }
  }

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

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  isCorrect(problem: Problem): boolean {
    const userAnswer = this.userAnswers.get(problem.id!) || '';
    if (problem.type === 'single') {
      return userAnswer === problem.answer;
    } else {
      const userAnswers = userAnswer.split('').sort().join('');
      const correctAnswers = problem.answer.split('').sort().join('');
      return userAnswers === correctAnswers;
    }
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }
}