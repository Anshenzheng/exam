import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../services/admin.service';
import { Problem } from '../../../models/problem.model';
import { ProblemDTO } from '../../../models/problem-dto.model';

@Component({
  selector: 'app-problem-management',
  templateUrl: './problem-management.component.html',
  styleUrls: ['./problem-management.component.scss']
})
export class ProblemManagementComponent implements OnInit {
  problems: Problem[] = [];
  selectedProblem: Problem | null = null;
  isEditing = false;
  showForm = false;
  showBatchImport = false;
  batchProblems: string = ''; // 批量导入的JSON字符串

  // 表单数据
  problemForm: ProblemDTO = {
    title: '',
    description: '',
    type: 'single',
    options: '{}',
    answer: '',
    analysis: '',
    difficulty: 'easy',
    tags: '[]'
  };

  constructor(private adminService: AdminService) { }

  ngOnInit(): void {
    this.loadProblems();
  }

  loadProblems(): void {
    this.adminService.getAllProblems().subscribe({
      next: (data) => {
        this.problems = data;
      },
      error: (error) => {
        console.error('加载题目失败:', error);
      }
    });
  }

  createProblem(): void {
    this.isEditing = false;
    this.showForm = true;
    this.showBatchImport = false;
    this.selectedProblem = null;
    this.resetForm();
  }

  showBatchImportForm(): void {
    this.showBatchImport = true;
    this.showForm = false;
    this.isEditing = false;
    this.selectedProblem = null;
    this.batchProblems = '';
  }

  importBatchProblems(): void {
    try {
      const problemDTOs: ProblemDTO[] = JSON.parse(this.batchProblems);
      this.adminService.createProblems(problemDTOs).subscribe({
        next: (data) => {
          this.loadProblems();
          this.cancelEdit();
          alert('批量导入成功！');
        },
        error: (error) => {
          console.error('批量导入失败:', error);
          alert('批量导入失败，请检查数据格式是否正确');
        }
      });
    } catch (e) {
      alert('JSON格式错误，请检查输入的数据格式');
    }
  }

  editProblem(problem: Problem): void {
    this.isEditing = true;
    this.showForm = true;
    this.showBatchImport = false;
    this.selectedProblem = problem;
    
    // 填充表单数据
    this.problemForm = {
      id: problem.id,
      title: problem.title,
      description: problem.description,
      type: problem.type,
      options: problem.options,
      answer: problem.answer,
      analysis: problem.analysis || '',
      difficulty: problem.difficulty,
      tags: problem.tags || '[]'
    };
  }

  saveProblem(): void {
    if (this.isEditing && this.selectedProblem) {
      // 更新题目
      this.adminService.updateProblem(this.selectedProblem.id!, this.problemForm).subscribe({
        next: (data) => {
          this.loadProblems();
          this.cancelEdit();
        },
        error: (error) => {
          console.error('更新题目失败:', error);
        }
      });
    } else {
      // 创建题目
      this.adminService.createProblem(this.problemForm).subscribe({
        next: (data) => {
          this.loadProblems();
          this.cancelEdit();
        },
        error: (error) => {
          console.error('创建题目失败:', error);
        }
      });
    }
  }

  deleteProblem(id: number): void {
    if (confirm('确定要删除这道题目吗？')) {
      this.adminService.deleteProblem(id).subscribe({
        next: () => {
          this.loadProblems();
        },
        error: (error) => {
          console.error('删除题目失败:', error);
        }
      });
    }
  }

  cancelEdit(): void {
    this.showForm = false;
    this.showBatchImport = false;
    this.resetForm();
  }

  resetForm(): void {
    this.problemForm = {
      title: '',
      description: '',
      type: 'single',
      options: '{}',
      answer: '',
      analysis: '',
      difficulty: 'easy',
      tags: '[]'
    };
  }

  addOption(): void {
    try {
      const options = JSON.parse(this.problemForm.options);
      const keys = Object.keys(options);
      const newKey = String.fromCharCode(65 + keys.length); // A, B, C, D...
      options[newKey] = '';
      this.problemForm.options = JSON.stringify(options);
    } catch (e) {
      console.error('解析选项失败:', e);
    }
  }

  removeOption(key: string): void {
    try {
      const options = JSON.parse(this.problemForm.options);
      delete options[key];
      this.problemForm.options = JSON.stringify(options);
    } catch (e) {
      console.error('解析选项失败:', e);
    }
  }

  getOptionsMap(): any {
    try {
      return JSON.parse(this.problemForm.options);
    } catch (e) {
      return {};
    }
  }
}