package com.exam.controller;

import com.exam.entity.Problem;
import com.exam.entity.User;
import com.exam.service.ProblemService;
import com.exam.service.UserService;
import com.exam.dto.ProblemDTO;
import com.exam.dto.UserDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminController {
    
    @Autowired
    private ProblemService problemService;
    
    @Autowired
    private UserService userService;
    
    // 题目管理
    @PostMapping("/problems")
    public ResponseEntity<Problem> createProblem(@RequestBody ProblemDTO problemDTO) {
        Problem problem = problemService.createProblem(problemDTO);
        return ResponseEntity.ok(problem);
    }
    
    @PostMapping("/problems/batch")
    public ResponseEntity<List<Problem>> createProblems(@RequestBody List<ProblemDTO> problemDTOs) {
        List<Problem> problems = problemService.createProblems(problemDTOs);
        return ResponseEntity.ok(problems);
    }
    
    @PutMapping("/problems/{id}")
    public ResponseEntity<Problem> updateProblem(@PathVariable Long id, @RequestBody ProblemDTO problemDTO) {
        Problem problem = problemService.updateProblem(id, problemDTO);
        if (problem != null) {
            return ResponseEntity.ok(problem);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/problems/{id}")
    public ResponseEntity<Void> deleteProblem(@PathVariable Long id) {
        problemService.deleteProblem(id);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/problems")
    public ResponseEntity<List<Problem>> getAllProblems() {
        List<Problem> problems = problemService.findAll();
        return ResponseEntity.ok(problems);
    }
    
    // 用户管理
    @PostMapping("/users")
    public ResponseEntity<User> createUser(@RequestBody UserDTO userDTO) {
        User user = userService.createUser(userDTO);
        return ResponseEntity.ok(user);
    }
    
    @PutMapping("/users/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody UserDTO userDTO) {
        User user = userService.updateUser(id, userDTO);
        if (user != null) {
            return ResponseEntity.ok(user);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.findAll();
        return ResponseEntity.ok(users);
    }
}