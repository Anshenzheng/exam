package com.exam.entity;

import lombok.Data;
import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "exam_record")
public class ExamRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(nullable = false)
    private String title;

    @Column(name = "question_ids", nullable = false, columnDefinition = "TEXT")
    private String questionIds; // JSON格式存储题目ID列表

    @Column(name = "user_answers", columnDefinition = "TEXT")
    private String userAnswers; // JSON格式存储用户答案列表

    @Column(nullable = false)
    private Integer score = 0;

    @Column(name = "start_time", nullable = false)
    private LocalDateTime startTime;

    @Column(name = "end_time")
    private LocalDateTime endTime;

    @Column(nullable = false)
    private Integer duration; // 考试时长(分钟)

    @Column(name = "create_time")
    private LocalDateTime createTime = LocalDateTime.now();
}