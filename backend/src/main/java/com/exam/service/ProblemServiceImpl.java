package com.exam.service;

import com.exam.entity.Problem;
import com.exam.repository.ProblemRepository;
import com.exam.dto.ProblemDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.commonmark.node.Node;
import org.commonmark.parser.Parser;
import org.commonmark.renderer.html.HtmlRenderer;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.List;
import java.util.ArrayList;
import org.springframework.core.ParameterizedTypeReference;
import java.util.Optional;
import java.util.stream.Collectors;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class ProblemServiceImpl implements ProblemService {
    
    @Autowired
    private ProblemRepository problemRepository;
    
    @Value("${ai.deepseek.api.key:}")
    private String deepSeekApiKey;

    @Value("${ai.deepseek.api.url:https://api.deepseek.com/v1/chat/completions}")
    private String deepSeekApiUrl;

    @Value("${ai.deepseek.model:deepseek-chat}")
    private String deepSeekModel;
    
    private ObjectMapper objectMapper = new ObjectMapper();
    private RestTemplate restTemplate = new RestTemplate();
    
    @Override
    public Problem createProblem(ProblemDTO problemDTO) {
        Problem problem = new Problem();
        BeanUtils.copyProperties(problemDTO, problem);
        return problemRepository.save(problem);
    }
    
    @Override
    public List<Problem> createProblems(List<ProblemDTO> problemDTOs) {
        return problemDTOs.stream()
                .map(this::createProblem)
                .collect(Collectors.toList());
    }
    
    @Override
    public Optional<Problem> findById(Long id) {
        return problemRepository.findById(id);
    }
    
    @Override
    public List<Problem> findAll() {
        return problemRepository.findAll();
    }
    
    @Override
    public List<Problem> findByType(String type) {
        return problemRepository.findByType(type);
    }
    
    @Override
    public List<Problem> findRandomProblems(int limit) {
        return problemRepository.findRandomProblems(limit);
    }
    
    @Override
    public List<Problem> findRandomProblemsByTag(String tag, int limit) {
        return problemRepository.findRandomProblemsByTag(tag, limit);
    }
    
    @Override
    public Problem updateProblem(Long id, ProblemDTO problemDTO) {
        Optional<Problem> optionalProblem = problemRepository.findById(id);
        if (optionalProblem.isPresent()) {
            Problem problem = optionalProblem.get();
            BeanUtils.copyProperties(problemDTO, problem);
            return problemRepository.save(problem);
        }
        return null;
    }
    
    @Override
    public void deleteProblem(Long id) {
        problemRepository.deleteById(id);
    }
    
    // 新增：获取所有题目标签
    @Override
    public List<String> findAllTags() {
        List<String> tagsJsonList = problemRepository.findAllTags();
        // 解析JSON格式的标签并去重
        return tagsJsonList.stream()
                .flatMap(tagsJson -> {
                    try {
                        List<String> tags = objectMapper.readValue(tagsJson, new TypeReference<List<String>>() {});
                        return tags.stream();
                    } catch (JsonProcessingException e) {
                        return java.util.stream.Stream.empty();
                    }
                })
                .distinct()
                .collect(Collectors.toList());
    }
    
    // 新增：获取AI智能解析
    @Override
    public String getAiAnalysis(Problem problem) {
        try {
            // 准备题目信息
            Map<String, Object> problemInfo = new HashMap<>();
            problemInfo.put("title", problem.getTitle());
            problemInfo.put("description", problem.getDescription());
            problemInfo.put("type", problem.getType());
            problemInfo.put("options", problem.getOptions());
            problemInfo.put("answer", problem.getAnswer());
            
            // 调用DeepSeek AI API
            String aiAnalysis = callDeepSeekAI(problemInfo);
            
            // 返回格式化的Markdown内容
            return formatAsMarkdown(aiAnalysis, problem);
        } catch (Exception e) {
            // 发生错误时返回默认解析
            return getDefaultAnalysis(problem);
        }
    }
    
    private String callDeepSeekAI(Map<String, Object> problemInfo) {
        try {
            // 构建提示词
            StringBuilder prompt = new StringBuilder();
            prompt.append("请对以下题目进行详细解析：\n\n");
            prompt.append("题目：").append(problemInfo.get("title")).append("\n");
            prompt.append("描述：").append(problemInfo.get("description")).append("\n");
            prompt.append("类型：").append("single".equals(problemInfo.get("type")) ? "单选题" : "多选题").append("\n");
            
            // 解析选项
            String optionsJson = (String) problemInfo.get("options");
            Map<String, String> options = objectMapper.readValue(optionsJson, new TypeReference<Map<String, String>>() {});
            prompt.append("选项：\n");
            for (Map.Entry<String, String> entry : options.entrySet()) {
                prompt.append(entry.getKey()).append(": ").append(entry.getValue()).append("\n");
            }
            
            prompt.append("\n请提供以下内容：\n");
            prompt.append("1. 对题目的理解\n");
            prompt.append("2. 对各个选项的详细解析\n");
            prompt.append("3. 正确选项是什么\n");
            prompt.append("4. 为什么正确选项是正确的\n");
            prompt.append("5. 为什么其他选项是错误的\n");
            prompt.append("\n请使用Markdown格式输出。");
            
            // 如果没有配置API密钥，使用模拟数据
            if (deepSeekApiKey == null || deepSeekApiKey.isEmpty()) {
                return generateMockAnalysis(problemInfo);
            }
            
            // 构建API请求
            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "Bearer " + deepSeekApiKey);
            headers.set("Content-Type", "application/json");
            
            // 构建请求体
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", deepSeekModel);
            
            // 构建messages
            List<Map<String, String>> messages = new ArrayList<>();
            Map<String, String> systemMessage = new HashMap<>();
            systemMessage.put("role", "system");
            systemMessage.put("content", "你是一个专业的试题解析助手，擅长对各类试题进行详细分析。");
            messages.add(systemMessage);
            
            Map<String, String> userMessage = new HashMap<>();
            userMessage.put("role", "user");
            userMessage.put("content", prompt.toString());
            messages.add(userMessage);
            
            requestBody.put("messages", messages);
            requestBody.put("temperature", 0.7);
            requestBody.put("max_tokens", 2000);
            
            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestBody, headers);
            
            // 调用API
            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                deepSeekApiUrl,
                HttpMethod.POST,
                requestEntity,
                new ParameterizedTypeReference<Map<String, Object>>() {}
            );
            
            // 解析响应
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List<?> choices = (List<?>) response.getBody().get("choices");
                if (choices != null && !choices.isEmpty()) {
                    Map<String, ?> choice = (Map<String, ?>) choices.get(0);
                    Map<String, String> message = (Map<String, String>) choice.get("message");
                    return message.get("content");
                }
            }
            
            // 如果API调用失败，使用模拟数据
            return generateMockAnalysis(problemInfo);
        } catch (Exception e) {
            // 记录错误日志
            System.err.println("DeepSeek API调用失败: " + e.getMessage());
            // 发生错误时返回模拟数据
            try {
                return generateMockAnalysis(problemInfo);
            } catch (Exception ex) {
                return "AI解析过程中出现错误: " + e.getMessage();
            }
        }
    }
    
    private String generateMockAnalysis(Map<String, Object> problemInfo) throws JsonProcessingException {
        StringBuilder analysis = new StringBuilder();
        analysis.append("# 题目解析\n\n");
        analysis.append("## 题目理解\n");
        analysis.append("这是一道关于").append(problemInfo.get("title")).append("的题目，主要考察相关知识点的掌握情况。\n\n");
        
        analysis.append("## 选项解析\n");
        String optionsJson = (String) problemInfo.get("options");
        Map<String, String> options = objectMapper.readValue(optionsJson, new TypeReference<Map<String, String>>() {});
        String correctAnswer = (String) problemInfo.get("answer");
        
        for (Map.Entry<String, String> entry : options.entrySet()) {
            analysis.append("### 选项 ").append(entry.getKey()).append("\n");
            analysis.append("**内容：** ").append(entry.getValue()).append("\n");
            
            if (correctAnswer.contains(entry.getKey())) {
                analysis.append("**判断：** ✅ 正确\n");
                analysis.append("**解析：** 该选项符合题目的要求，是正确的答案。\n\n");
            } else {
                analysis.append("**判断：** ❌ 错误\n");
                analysis.append("**解析：** 该选项存在错误，不符合题目的要求。\n\n");
            }
        }
        
        analysis.append("## 正确答案\n");
        analysis.append("正确选项是：**").append(correctAnswer).append("**\n\n");
        
        analysis.append("## 总结\n");
        analysis.append("本题主要考察了相关知识点，通过对各个选项的分析，可以更好地理解题目所涉及的概念。\n");
        
        return analysis.toString();
    }
    
    private String formatAsMarkdown(String aiAnalysis, Problem problem) {
        try {
            // 使用commonmark库将Markdown转换为HTML
            Parser parser = Parser.builder().build();
            Node document = parser.parse(aiAnalysis);
            HtmlRenderer renderer = HtmlRenderer.builder().build();
            return renderer.render(document);
        } catch (Exception e) {
            // 如果转换失败，返回原始内容
            return aiAnalysis;
        }
    }
    
    private String getDefaultAnalysis(Problem problem) {
        return "<h1>AI解析暂时不可用</h1><p>请稍后再试或使用系统自带的解析功能。</p>";
    }
}