import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Problem } from '../../models/problem.model';
import { AiAnalysisService } from '../../services/ai-analysis.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-problem',
  templateUrl: './problem.component.html',
  styleUrls: ['./problem.component.css']
})
export class ProblemComponent implements OnInit {
  @Input() problem: Problem | null = null;
  @Input() mode: string = 'practice'; // practice or exam
  @Input() userId: number = 1; // 用户ID，从父组件传入
  @Output() answerSubmitted = new EventEmitter<{ answer: string, isCorrect: boolean }>();
  
  selectedOptions: string[] = [];
  showAnswer = false;
  userAnswer = '';
  isSubmitted = false;
  isAnswerCorrect = false; // 新增：标记答案是否正确
  
  // AI解析相关属性
  aiAnalysis: any = null;
  showAiAnalysis = false;
  loadingAiAnalysis = false;
  aiAnalysisContent: SafeHtml = '';

  constructor(
    private aiAnalysisService: AiAnalysisService,
    private sanitizer: DomSanitizer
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
    this.aiAnalysis = null; // 重置AI解析
    this.showAiAnalysis = false;
    this.loadingAiAnalysis = false;
    this.aiAnalysisContent = '';
  }

  /**
   * 获取AI解析
   */
  getAiAnalysis(): void {
    if (!this.problem || !this.problem.id) return;
    
    this.loadingAiAnalysis = true;
    
    this.aiAnalysisService.getOrGenerateAnalysis(this.problem.id, this.userId).subscribe({
      next: (analysis) => {
        this.aiAnalysis = analysis;
        this.renderAiAnalysis();
        this.showAiAnalysis = true;
        this.loadingAiAnalysis = false;
      },
      error: (error) => {
        console.error('获取AI解析失败:', error);
        this.loadingAiAnalysis = false;
        // 显示错误提示
        this.aiAnalysis = {
          content: '抱歉，AI解析生成失败。请稍后重试。'
        };
        this.renderAiAnalysis();
        this.showAiAnalysis = true;
      }
    });
  }

  /**
   * 切换AI解析显示状态
   */
  toggleAiAnalysis(): void {
    this.showAiAnalysis = !this.showAiAnalysis;
  }

  /**
   * 渲染AI解析内容（支持Markdown）
   */
  private renderAiAnalysis(): void {
    if (!this.aiAnalysis || !this.aiAnalysis.content) return;
    
    // 简单的Markdown转换（可以根据需要引入更完整的Markdown解析库）
    let htmlContent = this.aiAnalysis.content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')  // 粗体
      .replace(/\*(.*?)\*/g, '<em>$1</em>')              // 斜体
      .replace(/\n/g, '<br>')                           // 换行
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')          // 三级标题
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')           // 二级标题
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')            // 一级标题
      .replace(/\[([^\]]+)\]\(([^\)]+)\)/g, '<a href="$2" target="_blank">$1</a>'); // 链接
    
    this.aiAnalysisContent = this.sanitizer.bypassSecurityTrustHtml(htmlContent);
  }
}