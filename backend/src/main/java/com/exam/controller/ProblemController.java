package com.exam.controller;

import com.exam.entity.Problem;
import com.exam.service.ProblemService;
import com.exam.service.DeepSeekService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.JsonProcessingException;

@RestController
@RequestMapping("/api/problems")
@CrossOrigin
public class ProblemController {
    
    @Autowired
    private ProblemService problemService;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Autowired
    private DeepSeekService deepSeekService;
    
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
    
    // 新增：AI解析API
    @PostMapping("/ai-analysis")
    public ResponseEntity<Map<String, Object>> getAiAnalysis(@RequestBody Problem problem) {
        try {
            // 构建题目内容
            StringBuilder problemContent = new StringBuilder();
            problemContent.append("题目类型: ").append(problem.getType().equals("single") ? "单选题" : "多选题").append("\n");
            problemContent.append("题目: ").append(problem.getTitle()).append("\n");
            problemContent.append("题目描述: ").append(problem.getDescription()).append("\n");
            problemContent.append("选项: ").append(getOptionsText(problem)).append("\n");
            problemContent.append("正确答案: ").append(problem.getAnswer()).append("\n");
            problemContent.append("题目难度: ").append(problem.getDifficulty()).append("\n");
            problemContent.append("题目标签: ").append(problem.getTags()).append("\n");

            // 调用DeepSeek API获取解析
            String analysis = deepSeekService.getProblemAnalysis(problemContent.toString());

            if (analysis == null || analysis.isEmpty()) {
                Map<String, Object> error = new HashMap<>();
                error.put("success", false);
                error.put("message", "AI解析结果为空");
                return ResponseEntity.badRequest().body(error);
            }

            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("analysis", analysis);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "AI解析失败: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
    
    private String getOptionsText(Problem problem) {
        try {
            JsonNode optionsNode = objectMapper.readTree(problem.getOptions());
            StringBuilder optionsText = new StringBuilder();
            optionsNode.fields().forEachRemaining(entry -> {
                optionsText.append(entry.getKey()).append(": ").append(entry.getValue().asText()).append("，");
            });
            return optionsText.length() > 0 ? optionsText.substring(0, optionsText.length() - 1) : "无选项";
        } catch (JsonProcessingException e) {
            return "选项解析失败: " + e.getMessage();
        }
    }
}