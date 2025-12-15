package com.exam.service;

import com.exam.entity.ExamRecord;
import com.exam.entity.Problem;
import com.exam.repository.ExamRecordRepository;
import com.exam.repository.ProblemRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExamServiceImpl implements ExamService {
    
    @Autowired
    private ExamRecordRepository examRecordRepository;
    
    @Autowired
    private ProblemRepository problemRepository;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Override
    public ExamRecord createExamRecord(Long userId, String title, List<Long> questionIds, Integer duration) {
        ExamRecord examRecord = new ExamRecord();
        examRecord.setUserId(userId);
        examRecord.setTitle(title);
        examRecord.setDuration(duration);
        examRecord.setStartTime(LocalDateTime.now());
        
        try {
            // 将题目ID列表转换为JSON字符串存储
            String questionIdsJson = objectMapper.writeValueAsString(questionIds);
            examRecord.setQuestionIds(questionIdsJson);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to serialize question IDs", e);
        }
        
        return examRecordRepository.save(examRecord);
    }
    
    @Override
    public ExamRecord startExam(Long examRecordId) {
        return examRecordRepository.findById(examRecordId).orElse(null);
    }
    
    @Override
    public ExamRecord endExam(Long examRecordId) {
        ExamRecord examRecord = examRecordRepository.findById(examRecordId).orElse(null);
        if (examRecord != null) {
            examRecord.setEndTime(LocalDateTime.now());
            // 这里应该计算考试得分，但由于我们没有用户的答题信息，
            // 实际应用中需要从前端传递答题信息来计算得分
            examRecord.setScore(0);
            return examRecordRepository.save(examRecord);
        }
        return null;
    }
    
    // 新增方法：根据用户答题结果计算分数
    @Override
    public ExamRecord endExamWithResults(Long examRecordId, List<String> userAnswers) {
        ExamRecord examRecord = examRecordRepository.findById(examRecordId).orElse(null);
        if (examRecord != null) {
            examRecord.setEndTime(LocalDateTime.now());
            
            // 保存用户答案
            saveUserAnswersToJson(examRecord, userAnswers);
            
            // 获取考试题目
            List<Problem> problems = getExamProblems(examRecordId);
            
            // 计算得分 - 每答对一题得1分
            int correctCount = 0;
            int totalQuestions = Math.min(problems.size(), userAnswers.size());
            
            for (int i = 0; i < totalQuestions; i++) {
                Problem problem = problems.get(i);
                String userAnswer = userAnswers.get(i);
                
                // 比较用户答案和正确答案（忽略顺序和空格）
                if (isAnswerCorrect(problem.getAnswer(), userAnswer)) {
                    correctCount++;
                }
            }
            
            // 每答对一题得1分
            examRecord.setScore(correctCount);
            
            return examRecordRepository.save(examRecord);
        }
        return null;
    }
    
    // 辅助方法：比较答案是否正确
    private boolean isAnswerCorrect(String correctAnswer, String userAnswer) {
        // 如果任一答案为null，则不正确
        if (correctAnswer == null || userAnswer == null) {
            return false;
        }
        
        // 去除空格并转换为字符数组
        char[] correctChars = correctAnswer.replaceAll("\\s+", "").toCharArray();
        char[] userChars = userAnswer.replaceAll("\\s+", "").toCharArray();
        
        // 排序后比较
        java.util.Arrays.sort(correctChars);
        java.util.Arrays.sort(userChars);
        
        return java.util.Arrays.equals(correctChars, userChars);
    }
    
    @Override
    public List<Problem> getExamProblems(Long examRecordId) {
        ExamRecord examRecord = examRecordRepository.findById(examRecordId).orElse(null);
        if (examRecord != null) {
            try {
                // 从JSON字符串中解析题目ID列表
                List<Long> questionIds = objectMapper.readValue(
                    examRecord.getQuestionIds(), 
                    new TypeReference<List<Long>>() {}
                );
                
                // 根据题目ID列表获取题目
                return questionIds.stream()
                    .map(problemRepository::findById)
                    .filter(java.util.Optional::isPresent)
                    .map(java.util.Optional::get)
                    .collect(Collectors.toList());
            } catch (JsonProcessingException e) {
                throw new RuntimeException("Failed to deserialize question IDs", e);
            }
        }
        return new ArrayList<>();
    }
    
    @Override
    public ExamRecord getExamRecordById(Long examRecordId) {
        return examRecordRepository.findById(examRecordId).orElse(null);
    }
    
    @Override
    public List<ExamRecord> getExamRecordsByUserId(Long userId) {
        return examRecordRepository.findByUserId(userId);
    }
    
    // 新增方法：删除考试记录
    @Override
    public void deleteExamRecord(Long examRecordId) {
        examRecordRepository.deleteById(examRecordId);
    }
    
    // 新增方法：保存用户答案
    @Override
    public ExamRecord saveUserAnswers(Long examRecordId, List<String> userAnswers) {
        ExamRecord examRecord = examRecordRepository.findById(examRecordId).orElse(null);
        if (examRecord != null) {
            saveUserAnswersToJson(examRecord, userAnswers);
            return examRecordRepository.save(examRecord);
        }
        return null;
    }
    
    // 辅助方法：将用户答案保存为JSON
    private void saveUserAnswersToJson(ExamRecord examRecord, List<String> userAnswers) {
        try {
            String userAnswersJson = objectMapper.writeValueAsString(userAnswers);
            examRecord.setUserAnswers(userAnswersJson);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to serialize user answers", e);
        }
    }
}