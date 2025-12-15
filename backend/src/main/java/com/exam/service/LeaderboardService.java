package com.exam.service;

import java.util.List;
import java.util.Map;

public interface LeaderboardService {
    List<Map<String, Object>> getOverallLeaderboard(int limit);
    List<Map<String, Object>> getLeaderboardByTag(String tag, int limit);
}