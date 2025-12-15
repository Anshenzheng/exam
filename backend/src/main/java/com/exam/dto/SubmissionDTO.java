package com.exam.dto;

import lombok.Data;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Data
public class SubmissionDTO {
    private Long id;
    
    @NotNull(message = "用户ID不能为空")
    private Long userId;
    
    @NotNull(message = "题目ID不能为空")
    private Long problemId;
    
    @NotBlank(message = "用户答案不能为空")
    private String userAnswer;
    
    private Boolean isCorrect;
}