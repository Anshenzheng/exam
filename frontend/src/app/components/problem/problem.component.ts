import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Problem } from '../../models/problem.model';
import { AiAnalysisService } from '../../services/ai-analysis.service';
import { AuthService } from '../../services/auth.service';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-problem',
  templateUrl: './problem.component.html',
  styleUrls: ['./problem.component.scss']
})
export class ProblemComponent implements OnInit {
  @Input() problem: Problem | null = null;
  @Input() mode: string = 'practice'; // practice or exam
  @Output() answerSubmitted = new EventEmitter<{ answer: string, isCorrect: boolean }>();
  
  selectedOptions: string[] = [];
  showAnswer = false;
  userAnswer = '';
  isSubmitted = false;
  isAnswerCorrect = false; // 新增：标记答案是否正确
  
  // AI解析相关
  showAiAnalysis = false;
  aiAnalysisContent: string = '';
  isAiAnalysisLoading = false;
  aiAnalysisError = false;

  constructor(
    private aiAnalysisService: AiAnalysisService,
    public authService: AuthService
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(): void {
    // 当题目变化时重置状态
    this.reset();
  }

  getOptions(): { key: string, text: string }[] {
    if (!this.problem || !this.problem.options) return [];
    
    try {
      const options = JSON.parse(this.problem.options);
      return Object.keys(options).map(key => ({
        key: key,
        text: options[key]
      }));
    } catch (e) {
      console.error('解析选项失败:', e);
      return [];
    }
  }

  isSelected(optionKey: string): boolean {
    return this.selectedOptions.includes(optionKey);
  }

  // 新增：检查选项是否是正确答案
  isCorrectOption(optionKey: string): boolean {
    if (!this.isSubmitted || !this.problem) return false;
    if (this.problem.type === 'single') {
      return this.problem.answer === optionKey;
    } else {
      return this.problem.answer.includes(optionKey);
    }
  }

  // 新增：检查选项是否是用户错误选择的答案
  isWrongSelectedOption(optionKey: string): boolean {
    if (!this.isSubmitted || this.isAnswerCorrect || !this.problem) return false;
    return this.selectedOptions.includes(optionKey) && !this.isCorrectOption(optionKey);
  }

  onOptionSelect(optionKey: string): void {
    if (this.isSubmitted) return;
    
    if (this.problem?.type === 'single') {
      // 单选题
      this.selectedOptions = [optionKey];
      this.userAnswer = optionKey;
    } else {
      // 多选题
      const index = this.selectedOptions.indexOf(optionKey);
      if (index > -1) {
        this.selectedOptions.splice(index, 1);
      } else {
        this.selectedOptions.push(optionKey);
      }
      this.userAnswer = this.selectedOptions.sort().join('');
    }
  }

  submitAnswer(): void {
    if (!this.userAnswer) return;
    
    this.isSubmitted = true;
    this.isAnswerCorrect = this.checkAnswer(); // 记录答案是否正确
    
    // 在练习模式下显示答案解析
    if (this.mode === 'practice') {
      this.showAnswer = true;
    }
    
    this.answerSubmitted.emit({
      answer: this.userAnswer,
      isCorrect: this.isAnswerCorrect
    });
  }

  checkAnswer(): boolean {
    if (!this.problem) return false;
    
    if (this.problem.type === 'single') {
      return this.userAnswer === this.problem.answer;
    } else {
      // 多选题答案比较
      const userAnswers = this.userAnswer.split('').sort().join('');
      const correctAnswers = this.problem.answer.split('').sort().join('');
      return userAnswers === correctAnswers;
    }
  }

  showAnalysis(): void {
    this.showAnswer = true;
  }

  reset(): void {
    this.selectedOptions = [];
    this.userAnswer = '';
    this.showAnswer = false;
    this.isSubmitted = false;
    this.isAnswerCorrect = false; // 重置答案正确性标记
    this.showAiAnalysis = false;
    this.aiAnalysisContent = '';
    this.isAiAnalysisLoading = false;
    this.aiAnalysisError = false;
  }

  // AI解析相关方法
  toggleAiAnalysis(): void {
    if (!this.problem) return;
    
    if (!this.showAiAnalysis) {
      // 如果未显示，先获取AI解析内容
      this.getAiAnalysis();
    } else {
      // 如果已显示，直接隐藏
      this.showAiAnalysis = false;
    }
  }

  getAiAnalysis(): void {
    if (!this.problem || !this.authService.isLoggedIn()) return;
    
    this.isAiAnalysisLoading = true;
    this.aiAnalysisError = false;
    
    this.aiAnalysisService.getAiAnalysis(this.problem)
      .pipe(
        catchError(error => {
          console.error('获取AI解析失败:', error);
          this.aiAnalysisError = true;
          this.isAiAnalysisLoading = false;
          return of('获取AI解析失败，请稍后重试。');
        })
      )
      .subscribe((analysis: string) => {
        this.aiAnalysisContent = analysis;
        this.showAiAnalysis = true;
        this.isAiAnalysisLoading = false;
      });
  }
}