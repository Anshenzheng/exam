package com.exam.service;

import com.exam.entity.Problem;
import com.exam.repository.ProblemRepository;
import com.exam.dto.ProblemDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class ProblemServiceImpl implements ProblemService {
    
    @Autowired
    private ProblemRepository problemRepository;
    
    private ObjectMapper objectMapper = new ObjectMapper();
    
    @Override
    public Problem createProblem(ProblemDTO problemDTO) {
        Problem problem = new Problem();
        BeanUtils.copyProperties(problemDTO, problem);
        return problemRepository.save(problem);
    }
    
    @Override
    public List<Problem> createProblems(List<ProblemDTO> problemDTOs) {
        return problemDTOs.stream()
                .map(this::createProblem)
                .collect(Collectors.toList());
    }
    
    @Override
    public Optional<Problem> findById(Long id) {
        return problemRepository.findById(id);
    }
    
    @Override
    public List<Problem> findAll() {
        return problemRepository.findAll();
    }
    
    @Override
    public List<Problem> findByType(String type) {
        return problemRepository.findByType(type);
    }
    
    @Override
    public List<Problem> findRandomProblems(int limit) {
        return problemRepository.findRandomProblems(limit);
    }
    
    @Override
    public List<Problem> findRandomProblemsByTag(String tag, int limit) {
        return problemRepository.findRandomProblemsByTag(tag, limit);
    }
    
    @Override
    public Problem updateProblem(Long id, ProblemDTO problemDTO) {
        Optional<Problem> optionalProblem = problemRepository.findById(id);
        if (optionalProblem.isPresent()) {
            Problem problem = optionalProblem.get();
            BeanUtils.copyProperties(problemDTO, problem);
            return problemRepository.save(problem);
        }
        return null;
    }
    
    @Override
    public void deleteProblem(Long id) {
        problemRepository.deleteById(id);
    }
    
    // 新增：获取所有题目标签
    @Override
    public List<String> findAllTags() {
        List<String> tagsJsonList = problemRepository.findAllTags();
        // 解析JSON格式的标签并去重
        return tagsJsonList.stream()
                .flatMap(tagsJson -> {
                    try {
                        List<String> tags = objectMapper.readValue(tagsJson, new TypeReference<List<String>>() {});
                        return tags.stream();
                    } catch (JsonProcessingException e) {
                        return java.util.stream.Stream.empty();
                    }
                })
                .distinct()
                .collect(Collectors.toList());
    }
}