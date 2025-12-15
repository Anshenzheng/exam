package com.exam.service;

import com.exam.entity.WrongProblem;
import java.util.List;
import java.util.Optional;

public interface WrongProblemService {
    WrongProblem addWrongProblem(Long userId, Long problemId, String userAnswer);
    List<WrongProblem> getWrongProblemsByUserId(Long userId);
    Optional<WrongProblem> getWrongProblemByUserIdAndProblemId(Long userId, Long problemId);
    void removeWrongProblem(Long userId, Long problemId);
    void removeAllWrongProblems(Long userId);
}