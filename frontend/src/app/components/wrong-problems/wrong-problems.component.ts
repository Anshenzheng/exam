import { Component, OnInit } from '@angular/core';
import { WrongProblemService } from '../../services/wrong-problem.service';
import { WrongProblem } from '../../models/wrong-problem.model';
import { ProblemService } from '../../services/problem.service';
import { Problem } from '../../models/problem.model';
import { Router } from '@angular/router'; // 新增导入

@Component({
  selector: 'app-wrong-problems',
  templateUrl: './wrong-problems.component.html',
  styleUrls: ['./wrong-problems.component.scss']
})
export class WrongProblemsComponent implements OnInit {
  wrongProblems: WrongProblem[] = [];
  problems: Map<number, Problem> = new Map();
  userId = 1; // 临时用户ID，实际应从认证服务获取
  
  // 新增：分页相关属性
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 0;
  
  // 新增：解析显示控制
  showAnalysis: Map<number, boolean> = new Map();

  constructor(
    private wrongProblemService: WrongProblemService,
    private problemService: ProblemService,
    private router: Router // 新增注入Router
  ) { }

  ngOnInit(): void {
    this.loadWrongProblems();
  }

  loadWrongProblems(): void {
    this.wrongProblemService.getWrongProblemsByUserId(this.userId).subscribe({
      next: (data: WrongProblem[]) => {
        this.wrongProblems = data;
        this.updatePagination(); // 更新分页信息
        // 加载错题对应的题目信息
        this.loadProblems();
        // 初始化解析显示状态
        this.initializeAnalysisState();
      },
      error: (error: any) => {
        console.error('加载错题失败:', error);
      }
    });
  }
  
  // 新增：初始化解析显示状态
  initializeAnalysisState(): void {
    this.wrongProblems.forEach(wp => {
      this.showAnalysis.set(wp.problemId, false);
    });
  }

  loadProblems(): void {
    this.wrongProblems.forEach(wp => {
      if (!this.problems.has(wp.problemId)) {
        this.problemService.getProblemById(wp.problemId).subscribe({
          next: (problem: Problem) => {
            this.problems.set(wp.problemId, problem);
          },
          error: (error: any) => {
            console.error('加载题目失败:', error);
          }
        });
      }
    });
  }

  removeWrongProblem(problemId: number): void {
    this.wrongProblemService.removeWrongProblem(this.userId, problemId).subscribe({
      next: () => {
        // 从列表中移除
        this.wrongProblems = this.wrongProblems.filter(wp => wp.problemId !== problemId);
        // 从题目映射中移除
        this.problems.delete(problemId);
        // 从解析显示状态中移除
        this.showAnalysis.delete(problemId);
        // 更新分页信息
        this.updatePagination();
        // 如果当前页没有数据且不是第一页，回到上一页
        if (this.getCurrentPageWrongProblems().length === 0 && this.currentPage > 1) {
          this.currentPage = Math.min(this.currentPage - 1, this.totalPages);
        }
      },
      error: (error: any) => {
        console.error('移除错题失败:', error);
      }
    });
  }

  removeAllWrongProblems(): void {
    this.wrongProblemService.removeAllWrongProblems(this.userId).subscribe({
      next: () => {
        this.wrongProblems = [];
        this.problems.clear();
        this.showAnalysis.clear();
        this.updatePagination(); // 更新分页信息
      },
      error: (error: any) => {
        console.error('清空错题失败:', error);
      }
    });
  }

  getProblem(problemId: number): Problem | undefined {
    return this.problems.get(problemId);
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
  
  // 新增：切换解析显示状态
  toggleAnalysis(problemId: number): void {
    const currentStatus = this.showAnalysis.get(problemId) || false;
    this.showAnalysis.set(problemId, !currentStatus);
  }
  
  // 新增：获取解析显示状态
  isAnalysisVisible(problemId: number): boolean {
    return this.showAnalysis.get(problemId) || false;
  }
  
  // 新增：返回主页
  goToHome(): void {
    this.router.navigate(['/home']);
  }
  
  // 新增：更新分页信息
  updatePagination(): void {
    this.totalPages = Math.ceil(this.wrongProblems.length / this.itemsPerPage);
    // 确保当前页不超过总页数
    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    }
    // 确保当前页至少为1
    if (this.currentPage < 1) {
      this.currentPage = 1;
    }
  }

  // 新增：获取当前页的错题
  getCurrentPageWrongProblems(): WrongProblem[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.wrongProblems.slice(startIndex, endIndex);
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
}