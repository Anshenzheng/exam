package com.exam.controller;

import com.exam.entity.Submission;
import com.exam.dto.SubmissionDTO;
import com.exam.service.SubmissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/submissions")
@CrossOrigin
public class SubmissionController {
    
    @Autowired
    private SubmissionService submissionService;
    
    @PostMapping
    public ResponseEntity<Submission> createSubmission(@Valid @RequestBody SubmissionDTO submissionDTO) {
        Submission submission = submissionService.createSubmission(submissionDTO);
        return ResponseEntity.ok(submission);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Submission> getSubmissionById(@PathVariable Long id) {
        return submissionService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Submission>> getSubmissionsByUserId(@PathVariable Long userId) {
        List<Submission> submissions = submissionService.findByUserId(userId);
        return ResponseEntity.ok(submissions);
    }
    
    @GetMapping("/user/{userId}/problem/{problemId}")
    public ResponseEntity<List<Submission>> getSubmissionsByUserIdAndProblemId(
            @PathVariable Long userId, 
            @PathVariable Long problemId) {
        List<Submission> submissions = submissionService.findByUserIdAndProblemId(userId, problemId);
        return ResponseEntity.ok(submissions);
    }
}