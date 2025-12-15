export interface Submission {
    id?: number;
    userId: number;
    problemId: number;
    userAnswer: string;
    isCorrect?: boolean;
}