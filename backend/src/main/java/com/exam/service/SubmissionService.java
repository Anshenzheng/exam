package com.exam.service;

import com.exam.entity.Submission;
import com.exam.dto.SubmissionDTO;
import java.util.List;
import java.util.Optional;

public interface SubmissionService {
    Submission createSubmission(SubmissionDTO submissionDTO);
    Optional<Submission> findById(Long id);
    List<Submission> findByUserId(Long userId);
    List<Submission> findByUserIdAndProblemId(Long userId, Long problemId);
    List<Submission> findAll();
}