import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Problem } from '../../models/problem.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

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
  isAiLoading = false;
  aiAnalysis: string | null = null;
  aiAnalysisHtml: string | null = null;

  constructor(private http: HttpClient) { }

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

  getAiAnalysis(): void {
    if (!this.problem) return;
    
    this.isAiLoading = true;
    this.http.post(`${environment.apiUrl}/problems/ai-analysis`, this.problem).subscribe(
      (response: any) => {
        if (response.success) {
          this.aiAnalysis = response.analysis;
          this.aiAnalysisHtml = this.markdownToHtml(response.analysis);
        } else {
          alert('AI解析失败: ' + response.message);
        }
        this.isAiLoading = false;
      },
      (error) => {
        console.error('AI解析请求失败:', error);
        alert('AI解析请求失败，请稍后重试');
        this.isAiLoading = false;
      }
    );
  }

  hideAiAnalysis(): void {
    this.aiAnalysis = null;
    this.aiAnalysisHtml = null;
  }

  markdownToHtml(markdown: string): string {
    // 简单的Markdown转换，支持标题、列表、粗体等
    let html = markdown;
    
    // 标题
    html = html.replace(/^### (.*)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.*)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.*)$/gm, '<h1>$1</h1>');
    
    // 粗体
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // 列表
    html = html.replace(/^- (.*)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/g, '<ul>$1</ul>');
    
    // 换行
    html = html.replace(/\n/g, '<br>');
    
    return html;
  }

  reset(): void {
    this.selectedOptions = [];
    this.userAnswer = '';
    this.showAnswer = false;
    this.isSubmitted = false;
    this.isAnswerCorrect = false; // 重置答案正确性标记
    this.aiAnalysis = null;
    this.aiAnalysisHtml = null;
    this.isAiLoading = false;
  }
}