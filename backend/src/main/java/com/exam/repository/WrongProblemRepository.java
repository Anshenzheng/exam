package com.exam.repository;

import com.exam.entity.WrongProblem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Repository
public interface WrongProblemRepository extends JpaRepository<WrongProblem, Long> {
    List<WrongProblem> findByUserId(Long userId);
    Optional<WrongProblem> findByUserIdAndProblemId(Long userId, Long problemId);
    
    @Modifying
    @Transactional
    void deleteByUserIdAndProblemId(Long userId, Long problemId);
    
    @Modifying
    @Transactional
    @Query("DELETE FROM WrongProblem wp WHERE wp.userId = :userId")
    void deleteAllByUserId(Long userId);
}