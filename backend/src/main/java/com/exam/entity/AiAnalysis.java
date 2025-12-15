package com.exam.entity;

import lombok.Data;
import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "ai_analysis")
public class AiAnalysis {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "problem_id", nullable = false)
    private Long problemId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content; // AI解析内容，支持Markdown格式

    @Column(name = "ai_model")
    private String aiModel; // 使用的AI模型，如DeepSeek

    @Column(name = "prompt_tokens")
    private Integer promptTokens; // 输入token数

    @Column(name = "completion_tokens")
    private Integer completionTokens; // 输出token数

    @Column(name = "total_tokens")
    private Integer totalTokens; // 总token数

    @Column(name = "create_time")
    private LocalDateTime createTime = LocalDateTime.now();

    @Column(name = "update_time")
    private LocalDateTime updateTime = LocalDateTime.now();
}