export interface ExamRecord {
    id?: number;
    userId: number;
    title: string;
    questionIds: string; // JSON格式存储题目ID列表
    userAnswers?: string; // JSON格式存储用户答案列表
    score?: number;
    startTime?: string;
    endTime?: string;
    duration: number; // 考试时长(分钟)
    createTime?: string;
}