package com.exam.entity;

import lombok.Data;
import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "problem")
public class Problem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String type = "single"; // single:单选题, multiple:多选题

    @Column(nullable = false, columnDefinition = "TEXT")
    private String options; // JSON格式存储选项

    @Column(nullable = false)
    private String answer; // 正确答案

    @Column(columnDefinition = "TEXT")
    private String analysis; // 答案解析

    @Column(nullable = false)
    private String difficulty = "easy"; // easy:简单, medium:中等, hard:困难

    private String tags; // JSON格式存储标签

    @Column(name = "create_time")
    private LocalDateTime createTime = LocalDateTime.now();

    @Column(name = "update_time")
    private LocalDateTime updateTime = LocalDateTime.now();
}