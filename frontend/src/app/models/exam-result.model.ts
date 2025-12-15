export interface ExamDetail {
    problemId: number;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
}

export interface ExamResult {
    total: number;
    correct: number;
    wrong: number;
    score: number;
    details: ExamDetail[];
}