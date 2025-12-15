import { Component, OnInit } from '@angular/core';
import { ProblemService } from '../../services/problem.service';
import { Problem } from '../../models/problem.model';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  allProblems: Problem[] = []; // 所有题目
  problems: Problem[] = []; // 当前页题目
  selectedMode = 'sequential'; // sequential, random, tag
  selectedTag = '';
  tags: string[] = []; // 从后端获取标签列表
  username = '用户'; // 临时用户名，实际应从认证服务获取
  currentUser: User | null = null;
  
  // 分页相关属性
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;

  constructor(
    private problemService: ProblemService,
    private router: Router,
    private userService: UserService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    // 获取当前用户信息
    this.userService.currentUser.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.username = user.nickname || user.username;
      }
    });
    
    this.loadProblems();
    this.loadTags(); // 加载标签列表
  }

  loadProblems(): void {
    this.problemService.getAllProblems().subscribe({
      next: (data) => {
        this.allProblems = data;
        this.updatePagination();
        this.updateCurrentPageProblems();
      },
      error: (error) => {
        console.error('加载题目失败:', error.message);
        // 可以在这里显示错误消息给用户
      }
    });
  }
  
  // 新增：加载标签列表
  loadTags(): void {
    this.problemService.getAllTags().subscribe({
      next: (data) => {
        this.tags = data;
      },
      error: (error) => {
        console.error('加载标签失败:', error);
      }
    });
  }

  // 更新分页信息
  updatePagination(): void {
    this.totalPages = Math.ceil(this.allProblems.length / this.itemsPerPage);
    // 确保当前页不超过总页数
    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    }
  }

  // 更新当前页显示的题目
  updateCurrentPageProblems(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.problems = this.allProblems.slice(startIndex, endIndex);
  }

  // 切换页面
  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updateCurrentPageProblems();
    }
  }

  // 获取页码数组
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

  startPractice(): void {
    // 根据选择的模式开始练习
    switch (this.selectedMode) {
      case 'sequential':
        // 顺序练习模式
        console.log('开始顺序练习');
        // 跳转到练习页面，传递练习模式参数
        this.router.navigate(['/practice'], { 
          queryParams: { mode: 'sequential' } 
        });
        break;
      case 'random':
        // 随机练习模式
        console.log('开始随机练习');
        // 跳转到练习页面，传递练习模式参数
        this.router.navigate(['/practice'], { 
          queryParams: { mode: 'random' } 
        });
        break;
      case 'tag':
        // 标签专题练习模式
        console.log('开始标签专题练习:', this.selectedTag);
        // 跳转到练习页面，传递练习模式和标签参数
        this.router.navigate(['/practice'], { 
          queryParams: { mode: 'tag', tag: this.selectedTag } 
        });
        break;
      case 'exam':
        // 模拟考试模式
        this.router.navigate(['/exam']);
        break;
    }
  }

  logout(): void {
    // 调用认证服务的登出方法
    this.authService.logout();
    // 跳转到登录页面
    this.router.navigate(['/login']);
  }
}