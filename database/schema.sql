-- 在线刷题系统数据库初始化脚本

-- 创建数据库
CREATE DATABASE IF NOT EXISTS exam_system DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE exam_system;

-- 用户表
CREATE TABLE `user` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(100) NOT NULL COMMENT '密码',
  `email` varchar(100) DEFAULT NULL COMMENT '邮箱',
  `nickname` varchar(50) DEFAULT NULL COMMENT '昵称',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像URL',
  `role` varchar(20) NOT NULL DEFAULT 'user' COMMENT '用户角色(user/admin)',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 题目表
CREATE TABLE `problem` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `title` varchar(200) NOT NULL COMMENT '题目标题',
  `description` text NOT NULL COMMENT '题目描述',
  `type` varchar(20) NOT NULL DEFAULT 'single' COMMENT '题目类型(single:单选题,multiple:多选题)',
  `options` text NOT NULL COMMENT '题目选项(JSON格式)',
  `answer` varchar(100) NOT NULL COMMENT '正确答案(单选为单个选项标识符，多选为选项标识符集合)',
  `analysis` text COMMENT '答案解析',
  `difficulty` varchar(20) NOT NULL DEFAULT 'easy' COMMENT '难度等级(easy/medium/hard)',
  `tags` varchar(500) DEFAULT NULL COMMENT '题目标签(JSON格式)',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='题目表';

-- 提交记录表
CREATE TABLE `submission` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint(20) NOT NULL COMMENT '用户ID',
  `problem_id` bigint(20) NOT NULL COMMENT '题目ID',
  `user_answer` varchar(100) NOT NULL COMMENT '用户答案',
  `is_correct` tinyint(1) NOT NULL DEFAULT '0' COMMENT '是否正确(0:错误,1:正确)',
  `submit_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '提交时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_problem_id` (`problem_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='提交记录表';

-- 考试记录表
CREATE TABLE `exam_record` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint(20) NOT NULL COMMENT '用户ID',
  `title` varchar(200) NOT NULL COMMENT '考试标题',
  `question_ids` text NOT NULL COMMENT '考试题目ID列表(JSON格式)',
  `user_answers` text COMMENT '用户答案列表(JSON格式)',
  `score` int(11) NOT NULL DEFAULT '0' COMMENT '考试得分',
  `start_time` datetime NOT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',
  `duration` int(11) NOT NULL COMMENT '考试时长(分钟)',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='考试记录表';

-- 错题表
CREATE TABLE `wrong_problem` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint(20) NOT NULL COMMENT '用户ID',
  `problem_id` bigint(20) NOT NULL COMMENT '题目ID',
  `user_answer` varchar(100) NOT NULL COMMENT '用户答案',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_problem` (`user_id`, `problem_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_problem_id` (`problem_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='错题表';

-- 插入初始管理员用户 (密码: admin123)
INSERT INTO `user` (`username`, `password`, `email`, `nickname`, `role`) VALUES 
('admin', '$2a$10$4Avi2ooJyf3O9FmoZbVPI.hdsexncoM8oXhR3t8gjVWR2Fxa650H6', 'admin@example.com', '管理员', 'admin');

-- 插入示例选择题
INSERT INTO `problem` (`title`, `description`, `type`, `options`, `answer`, `analysis`, `difficulty`, `tags`) VALUES 
('Java基本数据类型', '以下哪个不是Java的基本数据类型？', 'single', '{"A":"int","B":"float","C":"String","D":"boolean"}', 'C', 'String是Java中的类，不是基本数据类型', 'easy', '["Java","基础知识"]'),
('HTTP状态码', '以下哪些是HTTP的成功状态码？（多选）', 'multiple', '{"A":"200","B":"404","C":"500","D":"201"}', 'AD', '200表示请求成功，201表示已创建，都属于成功状态码', 'medium', '["网络","HTTP"]');

-- 插入新题目：S3数据传输题目
INSERT INTO `problem` (`title`, `description`, `type`, `options`, `answer`, `analysis`, `difficulty`, `tags`) VALUES 
('Amazon S3数据传输', 'A company collects data for temperature, humidity, and atmospheric pressure in cities across multiple continents. The average volume of data that the company collects from each site daily is 500 GB. Each site has a high-speed Internet connection.

The company wants to aggregate the data from all these global sites as quickly as possible in a single Amazon S3 bucket. The solution must minimize operational complexity.

Which solution meets these requirements?', 'single', '{"A":"Turn on S3 Transfer Acceleration on the destination S3 bucket. Use multipart uploads to directly upload site data to the destination S3 bucket.","B":"Upload the data from each site to an S3 bucket in the closest Region. Use S3 Cross-Region Replication to copy objects to the destination S3 bucket. Then remove the data from the origin S3 bucket.","C":"Schedule AWS Snowball Edge Storage Optimized device jobs daily to transfer data from each site to the closest Region. Use S3 Cross-Region Replication to copy objects to the destination S3 bucket.","D":"Upload the data from each site to an Amazon EC2 instance in the closest Region. Store the data in an Amazon Elastic Block Store (Amazon EBS) volume. At regular intervals, take an EBS snapshot and copy it to the Region that contains the destination S3 bucket. Restore the EBS volume in that Region."}', 'A', 'Keyword:

From GLOBAL sites as quickly as possible in a SINGLE S3 bucket.

Minimize operational complexity



A. is correct because S3 Transfer Acceleration is support for high speed transfer in Edge location and you can upload it immediately. Also with multipart uploads your big file can be uploaded in parallel.

B, C, D. is not minimize operational and fast when compare to answer A', 'medium', '["S3"]');

-- AI解析表
CREATE TABLE `ai_analysis` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `problem_id` bigint(20) NOT NULL COMMENT '题目ID',
  `user_id` bigint(20) NOT NULL COMMENT '用户ID',
  `content` text NOT NULL COMMENT 'AI解析内容(Markdown格式)',
  `ai_model` varchar(100) DEFAULT NULL COMMENT 'AI模型名称',
  `prompt_tokens` int(11) DEFAULT NULL COMMENT '输入token数',
  `completion_tokens` int(11) DEFAULT NULL COMMENT '输出token数',
  `total_tokens` int(11) DEFAULT NULL COMMENT '总token数',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_problem_user` (`problem_id`, `user_id`),
  KEY `idx_problem_id` (`problem_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='AI解析表';