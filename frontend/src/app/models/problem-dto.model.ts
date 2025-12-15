export interface ProblemDTO {
    id?: number;
    title: string;
    description: string;
    type: string; // single:单选题, multiple:多选题
    options: string; // JSON格式存储选项
    answer: string;
    analysis?: string;
    difficulty: string; // easy:简单, medium:中等, hard:困难
    tags?: string; // JSON格式存储标签
}