package com.exam.controller;

import com.exam.service.StatisticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/statistics")
@CrossOrigin
public class StatisticsController {
    
    @Autowired
    private StatisticsService statisticsService;
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<Map<String, Object>> getUserStatistics(@PathVariable Long userId) {
        Map<String, Object> statistics = statisticsService.getUserStatistics(userId);
        return ResponseEntity.ok(statistics);
    }
    
    @GetMapping("/problem/{problemId}")
    public ResponseEntity<Map<String, Object>> getProblemStatistics(@PathVariable Long problemId) {
        Map<String, Object> statistics = statisticsService.getProblemStatistics(problemId);
        return ResponseEntity.ok(statistics);
    }
    
    @GetMapping("/overall")
    public ResponseEntity<Map<String, Object>> getOverallStatistics() {
        Map<String, Object> statistics = statisticsService.getOverallStatistics();
        return ResponseEntity.ok(statistics);
    }
}