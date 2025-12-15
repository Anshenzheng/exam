package com.exam.service;

import com.exam.entity.Problem;
import com.exam.dto.ProblemDTO;
import java.util.List;
import java.util.Optional;

public interface ProblemService {
    Problem createProblem(ProblemDTO problemDTO);
    List<Problem> createProblems(List<ProblemDTO> problemDTOs);
    Optional<Problem> findById(Long id);
    List<Problem> findAll();
    List<Problem> findByType(String type);
    List<Problem> findRandomProblems(int limit);
    List<Problem> findRandomProblemsByTag(String tag, int limit);
    Problem updateProblem(Long id, ProblemDTO problemDTO);
    void deleteProblem(Long id);
    
    // 新增：获取所有题目标签
    List<String> findAllTags();
    
    // 新增：获取AI智能解析
    String getAiAnalysis(Problem problem);
}