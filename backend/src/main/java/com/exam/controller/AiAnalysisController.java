package com.exam.controller;

import com.exam.entity.Problem;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin
public class AiAnalysisController {
    
    @Value("${deepseek.api-key}")
    private String deepseekApiKey;
    
    @Value("${deepseek.base-url}")
    private String deepseekBaseUrl;
    
    @Value("${deepseek.model}")
    private String deepseekModel;
    
    private final RestTemplate restTemplate = new RestTemplate();
    
    @PostMapping("/analysis")
    public ResponseEntity<String> getAiAnalysis(@RequestBody Problem problem) {
        try {
            // 构建请求头
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + deepseekApiKey);
            
            // 构建请求体
            String prompt = buildPrompt(problem);
            
            Map<String, Object> requestBody = Map.of(
                "model", deepseekModel,
                "messages", List.of(
                    Map.of(
                        "role", "user",
                        "content", prompt
                    )
                ),
                "temperature", 0.7,
                "max_tokens", 1000
            );
            
            // 发送请求到DeepSeek API
            ResponseEntity<Map> response = restTemplate.exchange(
                deepseekBaseUrl + "/v1/chat/completions",
                HttpMethod.POST,
                new HttpEntity<>(requestBody, headers),
                Map.class
            );
            
            // 解析响应
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List<Map<String, Object>> choices = (List<Map<String, Object>>) response.getBody().get("choices");
                if (choices != null && !choices.isEmpty()) {
                    Map<String, Object> choice = choices.get(0);
                    Map<String, Object> message = (Map<String, Object>) choice.get("message");
                    String content = (String) message.get("content");
                    return ResponseEntity.ok(content);
                }
            }
            
            // 如果请求失败，返回模拟数据
            return ResponseEntity.ok(getMockAnalysis(problem));
        } catch (Exception e) {
            e.printStackTrace();
            // 如果请求失败，返回模拟数据
            return ResponseEntity.ok(getMockAnalysis(problem));
        }
    }
    
    private String buildPrompt(Problem problem) {
        StringBuilder prompt = new StringBuilder();
        
        prompt.append("请对以下题目进行详细解析：\n\n");
        prompt.append("题目：").append(problem.getTitle()).append("\n");
        prompt.append("类型：").append(problem.getType()).append("\n");
        prompt.append("难度：").append(problem.getDifficulty()).append("\n");
        prompt.append("选项：").append(problem.getOptions()).append("\n");
        prompt.append("正确答案：").append(problem.getAnswer()).append("\n");
        
        prompt.append("\n请按照以下格式进行解析：\n");
        prompt.append("# 题目理解\n");
        prompt.append("本题考察的核心知识点及解题思路...\n\n");
        prompt.append("# 选项解析\n");
        prompt.append("## 选项A\n");
        prompt.append("**解析**：...\n\n");
        prompt.append("## 选项B\n");
        prompt.append("**解析**：...\n\n");
        prompt.append("# 总结\n");
        prompt.append("本题的关键知识点和注意事项...\n");
        
        return prompt.toString();
    }
    
    private String getMockAnalysis(Problem problem) {
        // 模拟AI解析内容
        StringBuilder analysis = new StringBuilder();
        
        analysis.append("# 题目理解\n");
        analysis.append("本题考察").append(problem.getTitle()).append("相关知识。\n\n");
        
        analysis.append("# 选项解析\n");
        try {
            // 解析选项
            String optionsStr = problem.getOptions();
            // 简单解析JSON格式的选项
            optionsStr = optionsStr.replaceAll("\\{|\\}", "");
            String[] options = optionsStr.split(",");
            
            for (String option : options) {
                if (option.contains(":")) {
                    String[] parts = option.split(":");
                    if (parts.length >= 2) {
                        String key = parts[0].trim().replaceAll("\"", "");
                        String text = parts[1].trim().replaceAll("\"", "");
                        
                        analysis.append("## 选项").append(key).append("\n");
                        if (problem.getAnswer().contains(key)) {
                            analysis.append("**正确答案**：").append(text).append("\n");
                            analysis.append("**解析**：该选项符合题目要求，是正确的解决方案。\n\n");
                        } else {
                            analysis.append("**错误答案**：").append(text).append("\n");
                            analysis.append("**解析**：该选项不符合题目要求，存在以下问题：...\n\n");
                        }
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        analysis.append("# 总结\n");
        analysis.append("正确答案是：").append(problem.getAnswer()).append("\n");
        analysis.append("本题主要考察对基础知识的掌握，需要注意...\n");
        
        return analysis.toString();
    }
}
