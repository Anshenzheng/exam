package com.exam.service;

import com.exam.entity.WrongProblem;
import com.exam.repository.WrongProblemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class WrongProblemServiceImpl implements WrongProblemService {
    
    @Autowired
    private WrongProblemRepository wrongProblemRepository;
    
    @Override
    public WrongProblem addWrongProblem(Long userId, Long problemId, String userAnswer) {
        // 检查是否已经存在该错题
        Optional<WrongProblem> existingWrongProblem = 
            wrongProblemRepository.findByUserIdAndProblemId(userId, problemId);
        
        if (existingWrongProblem.isPresent()) {
            // 如果已存在，更新用户答案和更新时间
            WrongProblem wrongProblem = existingWrongProblem.get();
            wrongProblem.setUserAnswer(userAnswer);
            wrongProblem.setUpdateTime(java.time.LocalDateTime.now());
            return wrongProblemRepository.save(wrongProblem);
        } else {
            // 如果不存在，创建新的错题记录
            WrongProblem wrongProblem = new WrongProblem();
            wrongProblem.setUserId(userId);
            wrongProblem.setProblemId(problemId);
            wrongProblem.setUserAnswer(userAnswer);
            return wrongProblemRepository.save(wrongProblem);
        }
    }
    
    @Override
    public List<WrongProblem> getWrongProblemsByUserId(Long userId) {
        return wrongProblemRepository.findByUserId(userId);
    }
    
    @Override
    public Optional<WrongProblem> getWrongProblemByUserIdAndProblemId(Long userId, Long problemId) {
        return wrongProblemRepository.findByUserIdAndProblemId(userId, problemId);
    }
    
    @Override
    public void removeWrongProblem(Long userId, Long problemId) {
        wrongProblemRepository.deleteByUserIdAndProblemId(userId, problemId);
    }
    
    @Override
    public void removeAllWrongProblems(Long userId) {
        wrongProblemRepository.deleteAllByUserId(userId);
    }
}