package com.exam.service;

import java.util.Map;

public interface StatisticsService {
    Map<String, Object> getUserStatistics(Long userId);
    Map<String, Object> getProblemStatistics(Long problemId);
    Map<String, Object> getOverallStatistics();
}