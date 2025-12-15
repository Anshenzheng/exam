package com.exam.service;

import com.exam.entity.Submission;
import com.exam.dto.SubmissionDTO;
import com.exam.repository.SubmissionRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class SubmissionServiceImpl implements SubmissionService {
    
    @Autowired
    private SubmissionRepository submissionRepository;
    
    @Override
    public Submission createSubmission(SubmissionDTO submissionDTO) {
        Submission submission = new Submission();
        BeanUtils.copyProperties(submissionDTO, submission);
        return submissionRepository.save(submission);
    }
    
    @Override
    public Optional<Submission> findById(Long id) {
        return submissionRepository.findById(id);
    }
    
    @Override
    public List<Submission> findByUserId(Long userId) {
        return submissionRepository.findByUserId(userId);
    }
    
    @Override
    public List<Submission> findByUserIdAndProblemId(Long userId, Long problemId) {
        return submissionRepository.findByUserIdAndProblemId(userId, problemId);
    }
    
    @Override
    public List<Submission> findAll() {
        return submissionRepository.findAll();
    }
}