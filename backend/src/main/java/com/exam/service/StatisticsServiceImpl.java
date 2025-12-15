package com.exam.service;

import com.exam.repository.SubmissionRepository;
import com.exam.repository.ProblemRepository;
import com.exam.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

@Service
public class StatisticsServiceImpl implements StatisticsService {
    
    @Autowired
    private SubmissionRepository submissionRepository;
    
    @Autowired
    private ProblemRepository problemRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Override
    public Map<String, Object> getUserStatistics(Long userId) {
        Map<String, Object> statistics = new HashMap<>();
        
        // 用户总答题数
        long totalSubmissions = submissionRepository.findByUserId(userId).size();
        statistics.put("totalSubmissions", totalSubmissions);
        
        // 用户答对题数
        long correctSubmissions = submissionRepository.findByUserId(userId)
                .stream()
                .filter(submission -> Boolean.TRUE.equals(submission.getIsCorrect()))
                .count();
        statistics.put("correctSubmissions", correctSubmissions);
        
        // 用户正确率
        double accuracy = totalSubmissions > 0 ? (double) correctSubmissions / totalSubmissions : 0;
        statistics.put("accuracy", String.format("%.2f%%", accuracy * 100));
        
        return statistics;
    }
    
    @Override
    public Map<String, Object> getProblemStatistics(Long problemId) {
        Map<String, Object> statistics = new HashMap<>();
        
        // 题目总答题数
        long totalSubmissions = submissionRepository.findByUserIdAndProblemId(0L, problemId).size();
        statistics.put("totalSubmissions", totalSubmissions);
        
        // 题目答对数
        long correctSubmissions = submissionRepository.findByUserIdAndProblemId(0L, problemId)
                .stream()
                .filter(submission -> Boolean.TRUE.equals(submission.getIsCorrect()))
                .count();
        statistics.put("correctSubmissions", correctSubmissions);
        
        // 题目正确率
        double accuracy = totalSubmissions > 0 ? (double) correctSubmissions / totalSubmissions : 0;
        statistics.put("accuracy", String.format("%.2f%%", accuracy * 100));
        
        return statistics;
    }
    
    @Override
    public Map<String, Object> getOverallStatistics() {
        Map<String, Object> statistics = new HashMap<>();
        
        // 总用户数
        long totalUsers = userRepository.count();
        statistics.put("totalUsers", totalUsers);
        
        // 总题目数
        long totalProblems = problemRepository.count();
        statistics.put("totalProblems", totalProblems);
        
        // 总答题数
        long totalSubmissions = submissionRepository.count();
        statistics.put("totalSubmissions", totalSubmissions);
        
        return statistics;
    }
}