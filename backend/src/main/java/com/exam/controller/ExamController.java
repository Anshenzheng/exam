package com.exam.controller;

import com.exam.entity.ExamRecord;
import com.exam.entity.Problem;
import com.exam.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/exams")
@CrossOrigin
public class ExamController {
    
    @Autowired
    private ExamService examService;
    
    @PostMapping
    public ResponseEntity<ExamRecord> createExam(
            @RequestParam Long userId,
            @RequestParam String title,
            @RequestBody List<Long> questionIds,
            @RequestParam Integer duration) {
        ExamRecord examRecord = examService.createExamRecord(userId, title, questionIds, duration);
        return ResponseEntity.ok(examRecord);
    }
    
    @PostMapping("/{examId}/start")
    public ResponseEntity<ExamRecord> startExam(@PathVariable Long examId) {
        ExamRecord examRecord = examService.startExam(examId);
        if (examRecord != null) {
            return ResponseEntity.ok(examRecord);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @PostMapping("/{examId}/end")
    public ResponseEntity<ExamRecord> endExam(@PathVariable Long examId) {
        ExamRecord examRecord = examService.endExam(examId);
        if (examRecord != null) {
            return ResponseEntity.ok(examRecord);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    // 新增接口：结束考试并计算分数
    @PostMapping("/{examId}/end-with-results")
    public ResponseEntity<ExamRecord> endExamWithResults(
            @PathVariable Long examId,
            @RequestBody List<String> userAnswers) {
        ExamRecord examRecord = examService.endExamWithResults(examId, userAnswers);
        if (examRecord != null) {
            return ResponseEntity.ok(examRecord);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/{examId}/problems")
    public ResponseEntity<List<Problem>> getExamProblems(@PathVariable Long examId) {
        List<Problem> problems = examService.getExamProblems(examId);
        return ResponseEntity.ok(problems);
    }
    
    @GetMapping("/{examId}")
    public ResponseEntity<ExamRecord> getExamRecord(@PathVariable Long examId) {
        ExamRecord examRecord = examService.getExamRecordById(examId);
        if (examRecord != null) {
            return ResponseEntity.ok(examRecord);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ExamRecord>> getExamRecordsByUserId(@PathVariable Long userId) {
        List<ExamRecord> examRecords = examService.getExamRecordsByUserId(userId);
        return ResponseEntity.ok(examRecords);
    }
    
    // 新增接口：删除考试记录
    @DeleteMapping("/{examId}")
    public ResponseEntity<Void> deleteExamRecord(@PathVariable Long examId) {
        try {
            // 先检查考试记录是否存在
            ExamRecord examRecord = examService.getExamRecordById(examId);
            if (examRecord == null) {
                return ResponseEntity.notFound().build();
            }
            
            examService.deleteExamRecord(examId);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            e.printStackTrace(); // 打印错误日志
            return ResponseEntity.status(500).build(); // 返回500错误
        }
    }
    
    // 新增接口：保存用户答案
    @PostMapping("/{examId}/user-answers")
    public ResponseEntity<ExamRecord> saveUserAnswers(
            @PathVariable Long examId,
            @RequestBody List<String> userAnswers) {
        ExamRecord examRecord = examService.saveUserAnswers(examId, userAnswers);
        if (examRecord != null) {
            return ResponseEntity.ok(examRecord);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}