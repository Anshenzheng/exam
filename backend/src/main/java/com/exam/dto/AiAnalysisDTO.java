package com.exam.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AiAnalysisDTO {
    private Long id;
    private Long problemId;
    private Long userId;
    private String content;
    private String aiModel;
    private Integer promptTokens;
    private Integer completionTokens;
    private Integer totalTokens;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}