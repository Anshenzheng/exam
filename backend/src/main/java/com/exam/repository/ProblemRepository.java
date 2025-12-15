package com.exam.repository;

import com.exam.entity.Problem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProblemRepository extends JpaRepository<Problem, Long> {
    List<Problem> findByType(String type);
    
    @Query(value = "SELECT * FROM problem WHERE tags IS NOT NULL AND tags != '' AND JSON_CONTAINS(tags, CONCAT('\"', :tag, '\"')) ORDER BY RAND() LIMIT :limit", nativeQuery = true)
    List<Problem> findRandomProblemsByTag(@Param("tag") String tag, @Param("limit") int limit);
    
    @Query(value = "SELECT * FROM problem ORDER BY RAND() LIMIT :limit", nativeQuery = true)
    List<Problem> findRandomProblems(@Param("limit") int limit);
    
    // 新增：获取所有题目标签
    @Query(value = "SELECT DISTINCT tags FROM problem WHERE tags IS NOT NULL AND tags != ''", nativeQuery = true)
    List<String> findAllTags();
}