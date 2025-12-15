package com.exam.service;

import com.exam.entity.ExamRecord;
import com.exam.entity.Problem;
import java.util.List;

public interface ExamService {
    ExamRecord createExamRecord(Long userId, String title, List<Long> questionIds, Integer duration);
    ExamRecord startExam(Long examRecordId);
    ExamRecord endExam(Long examRecordId);
    ExamRecord endExamWithResults(Long examRecordId, List<String> userAnswers);
    List<Problem> getExamProblems(Long examRecordId);
    ExamRecord getExamRecordById(Long examRecordId);
    List<ExamRecord> getExamRecordsByUserId(Long userId);
    void deleteExamRecord(Long examRecordId);
    
    // 新增方法：保存用户答案
    ExamRecord saveUserAnswers(Long examRecordId, List<String> userAnswers);
}