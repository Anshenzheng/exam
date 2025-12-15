package com.exam.controller;

import com.exam.entity.Problem;
import com.exam.service.ProblemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/problems")
@CrossOrigin
public class ProblemController {
    
    @Autowired
    private ProblemService problemService;
    
    @GetMapping
    public ResponseEntity<List<Problem>> getAllProblems() {
        List<Problem> problems = problemService.findAll();
        return ResponseEntity.ok(problems);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Problem> getProblemById(@PathVariable Long id) {
        return problemService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/type/{type}")
    public ResponseEntity<List<Problem>> getProblemsByType(@PathVariable String type) {
        List<Problem> problems = problemService.findByType(type);
        return ResponseEntity.ok(problems);
    }
    
    @GetMapping("/random")
    public ResponseEntity<List<Problem>> getRandomProblems(@RequestParam(defaultValue = "10") int limit) {
        List<Problem> problems = problemService.findRandomProblems(limit);
        return ResponseEntity.ok(problems);
    }
    
    @GetMapping("/tag/{tag}")
    public ResponseEntity<List<Problem>> getProblemsByTag(
            @PathVariable String tag, 
            @RequestParam(defaultValue = "10") int limit) {
        List<Problem> problems = problemService.findRandomProblemsByTag(tag, limit);
        return ResponseEntity.ok(problems);
    }
    
    // 新增：获取所有题目标签
    @GetMapping("/tags")
    public ResponseEntity<List<String>> getAllTags() {
        List<String> tags = problemService.findAllTags();
        return ResponseEntity.ok(tags);
    }
    
    // 新增：获取AI智能解析
    @GetMapping("/{id}/ai-analysis")
    public ResponseEntity<String> getAiAnalysis(@PathVariable Long id) {
        return problemService.findById(id)
                .map(problem -> {
                    // 调用AI解析服务获取解析内容
                    String aiAnalysis = problemService.getAiAnalysis(problem);
                    return ResponseEntity.ok(aiAnalysis);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}