package com.exam.repository;

import com.exam.entity.AiAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AiAnalysisRepository extends JpaRepository<AiAnalysis, Long> {
    
    // 根据题目ID和用户ID查找AI解析
    Optional<AiAnalysis> findByProblemIdAndUserId(Long problemId, Long userId);
    
    // 根据题目ID查找所有AI解析
    List<AiAnalysis> findByProblemId(Long problemId);
    
    // 根据用户ID查找所有AI解析
    List<AiAnalysis> findByUserId(Long userId);
    
    // 检查指定题目和用户是否已有AI解析
    boolean existsByProblemIdAndUserId(Long problemId, Long userId);
    
    // 获取最近创建的AI解析
    @Query("SELECT a FROM AiAnalysis a WHERE a.problemId = :problemId AND a.userId = :userId ORDER BY a.createTime DESC")
    List<AiAnalysis> findLatestByProblemIdAndUserId(@Param("problemId") Long problemId, @Param("userId") Long userId);
}