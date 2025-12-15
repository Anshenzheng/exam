export interface ExamStatistics {
    totalUsers?: number;
    totalProblems?: number;
    totalSubmissions?: number;
    correctSubmissions?: number;
    accuracy?: string;
    [key: string]: any; // 允许其他动态属性
}