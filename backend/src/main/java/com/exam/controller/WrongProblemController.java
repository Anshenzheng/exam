package com.exam.controller;

import com.exam.entity.WrongProblem;
import com.exam.service.WrongProblemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wrong-problems")
@CrossOrigin
public class WrongProblemController {
    
    @Autowired
    private WrongProblemService wrongProblemService;
    
    @PostMapping
    public ResponseEntity<WrongProblem> addWrongProblem(
            @RequestParam Long userId,
            @RequestParam Long problemId,
            @RequestParam String userAnswer) {
        WrongProblem wrongProblem = wrongProblemService.addWrongProblem(userId, problemId, userAnswer);
        return ResponseEntity.ok(wrongProblem);
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<WrongProblem>> getWrongProblemsByUserId(@PathVariable Long userId) {
        List<WrongProblem> wrongProblems = wrongProblemService.getWrongProblemsByUserId(userId);
        return ResponseEntity.ok(wrongProblems);
    }
    
    @DeleteMapping
    public ResponseEntity<Void> removeWrongProblem(
            @RequestParam Long userId,
            @RequestParam Long problemId) {
        wrongProblemService.removeWrongProblem(userId, problemId);
        return ResponseEntity.ok().build();
    }
    
    @DeleteMapping("/user/{userId}")
    public ResponseEntity<Void> removeAllWrongProblems(@PathVariable Long userId) {
        wrongProblemService.removeAllWrongProblems(userId);
        return ResponseEntity.ok().build();
    }
}