package com.exam.controller;

import com.exam.dto.AiAnalysisDTO;
import com.exam.service.AiAnalysisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai-analysis")
@CrossOrigin
public class AiAnalysisController {
    
    @Autowired
    private AiAnalysisService aiAnalysisService;
    
    /**
     * 获取或生成AI解析
     */
    @GetMapping("/problem/{problemId}/user/{userId}")
    public ResponseEntity<?> getOrGenerateAnalysis(
            @PathVariable Long problemId,
            @PathVariable Long userId) {
        try {
            AiAnalysisDTO analysis = aiAnalysisService.getOrGenerateAnalysis(problemId, userId);
            return ResponseEntity.ok(analysis);
        } catch (Exception e) {
            // 记录详细错误日志
            System.err.println("AI解析生成失败 - 问题ID: " + problemId + ", 用户ID: " + userId);
            System.err.println("错误类型: " + e.getClass().getSimpleName());
            System.err.println("错误消息: " + e.getMessage());
            e.printStackTrace();
            
            // 返回更详细的错误信息
            com.exam.dto.ErrorResponse errorResponse = new com.exam.dto.ErrorResponse(
                "AI解析生成失败", 
                e.getMessage()
            );
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
    
    /**
     * 生成新的AI解析（强制重新生成）
     */
    @PostMapping("/generate")
    public ResponseEntity<?> generateAnalysis(
            @RequestParam Long problemId,
            @RequestParam Long userId) {
        try {
            AiAnalysisDTO analysis = aiAnalysisService.generateAnalysis(problemId, userId);
            return ResponseEntity.ok(analysis);
        } catch (Exception e) {
            com.exam.dto.ErrorResponse errorResponse = new com.exam.dto.ErrorResponse(
                "AI解析生成失败", 
                e.getMessage()
            );
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
    
    /**
     * 根据题目ID获取AI解析
     */
    @GetMapping("/problem/{problemId}")
    public ResponseEntity<AiAnalysisDTO> getAnalysisByProblemId(
            @PathVariable Long problemId,
            @RequestParam Long userId) {
        AiAnalysisDTO analysis = aiAnalysisService.getAnalysisByProblemId(problemId, userId);
        if (analysis != null) {
            return ResponseEntity.ok(analysis);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * 获取用户的所有AI解析
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<java.util.List<AiAnalysisDTO>> getUserAnalyses(
            @PathVariable Long userId) {
        java.util.List<AiAnalysisDTO> analyses = aiAnalysisService.getUserAnalyses(userId);
        return ResponseEntity.ok(analyses);
    }
    
    /**
     * 删除AI解析
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAnalysis(@PathVariable Long id) {
        try {
            aiAnalysisService.deleteAnalysis(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}