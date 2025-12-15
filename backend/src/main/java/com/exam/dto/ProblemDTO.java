package com.exam.dto;

import lombok.Data;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Data
public class ProblemDTO {
    private Long id;
    
    @NotBlank(message = "题目标题不能为空")
    private String title;
    
    @NotBlank(message = "题目描述不能为空")
    private String description;
    
    @NotBlank(message = "题目类型不能为空")
    private String type; // single:单选题, multiple:多选题
    
    @NotBlank(message = "题目选项不能为空")
    private String options; // JSON格式存储选项
    
    @NotBlank(message = "正确答案不能为空")
    private String answer;
    
    private String analysis;
    
    @NotNull(message = "难度等级不能为空")
    private String difficulty; // easy:简单, medium:中等, hard:困难
    
    private String tags; // JSON格式存储标签
}