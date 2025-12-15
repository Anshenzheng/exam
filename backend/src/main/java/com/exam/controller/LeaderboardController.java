package com.exam.controller;

import com.exam.service.LeaderboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaderboard")
@CrossOrigin
public class LeaderboardController {
    
    @Autowired
    private LeaderboardService leaderboardService;
    
    @GetMapping("/overall")
    public ResponseEntity<List<Map<String, Object>>> getOverallLeaderboard(
            @RequestParam(defaultValue = "10") int limit) {
        List<Map<String, Object>> leaderboard = leaderboardService.getOverallLeaderboard(limit);
        return ResponseEntity.ok(leaderboard);
    }
    
    @GetMapping("/tag/{tag}")
    public ResponseEntity<List<Map<String, Object>>> getLeaderboardByTag(
            @PathVariable String tag,
            @RequestParam(defaultValue = "10") int limit) {
        List<Map<String, Object>> leaderboard = leaderboardService.getLeaderboardByTag(tag, limit);
        return ResponseEntity.ok(leaderboard);
    }
}