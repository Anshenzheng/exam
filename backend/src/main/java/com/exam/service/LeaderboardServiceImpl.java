package com.exam.service;

import com.exam.repository.SubmissionRepository;
import com.exam.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class LeaderboardServiceImpl implements LeaderboardService {
    
    @Autowired
    private SubmissionRepository submissionRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Override
    public List<Map<String, Object>> getOverallLeaderboard(int limit) {
        // 获取所有用户
        List<com.exam.entity.User> allUsers = userRepository.findAll();
        
        // 计算每个用户的正确答题数
        List<Map<String, Object>> leaderboard = allUsers.stream()
            .map(user -> {
                long correctCount = submissionRepository.findByUserId(user.getId())
                    .stream()
                    .filter(submission -> Boolean.TRUE.equals(submission.getIsCorrect()))
                    .count();
                
                Map<String, Object> userStats = new HashMap<>();
                userStats.put("userId", user.getId());
                userStats.put("username", user.getUsername());
                userStats.put("correctCount", correctCount);
                return userStats;
            })
            .sorted((a, b) -> ((Long) b.get("correctCount")).compareTo((Long) a.get("correctCount")))
            .limit(limit)
            .collect(Collectors.toList());
        
        return leaderboard;
    }
    
    @Override
    public List<Map<String, Object>> getLeaderboardByTag(String tag, int limit) {
        // 这个功能需要关联题目标签信息，简化实现
        // 实际应用中需要更复杂的查询逻辑
        return getOverallLeaderboard(limit);
    }
}