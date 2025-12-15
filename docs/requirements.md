# 在线刷题系统需求约束文档

## 1. 项目概述

### 1.1 项目名称
简单版在线刷题系统

### 1.2 项目目标
开发一个基于Web的在线选择题刷题平台，用户可以在线浏览题目、提交答案并查看结果。系统支持单选题和多选题，提供多种刷题模式。主要面向知识学习和测试练习。

### 1.3 技术栈
- 前端：Angular
- 后端：Java (Spring Boot)
- 数据库：MySQL

## 2. 功能需求

### 2.1 用户管理模块
- 用户注册与登录
- 用户信息管理（昵称、头像等）
- 用户权限管理（普通用户、管理员）

### 2.2 题目管理模块
- 题目浏览（分页、分类、搜索）
- 题目详情查看（题目描述、选项）
- 题目标签分类（如：数学、语文、英语等）
- 管理员题目管理（增删改查）
- 题目类型管理（单选题、多选题）

### 2.3 刷题模块
- 顺序刷题模式
- 随机刷题模式
- 标签专题刷题模式
- 模拟考试模式
- 练习模式
- 答题卡功能
- 答案提交与自动判分
- 答题记录查看

### 2.4 统计模块
- 用户刷题统计
- 题目正确率统计
- 排行榜功能
- 学习进度跟踪
- 错题库管理

## 3. 非功能需求

### 3.1 性能要求
- 系统响应时间不超过3秒
- 支持至少1000并发用户

### 3.2 安全要求
- 用户密码加密存储
- SQL注入防护
- XSS攻击防护
- API接口访问控制

### 3.3 可用性要求
- 系统可用性≥99%
- 支持主流浏览器（Chrome、Firefox、Safari）
- 响应式设计，支持移动端访问

### 3.4 兼容性要求
- 前端兼容现代浏览器
- 后端支持Java 8及以上版本
- 数据库支持MySQL 5.7及以上版本

## 4. 技术约束

### 4.1 前端约束
- 使用Angular 12+版本
- 使用TypeScript开发
- 组件化开发模式
- 使用Angular Material UI组件库
- 响应式编程（RxJS）

### 4.2 后端约束
- 使用Spring Boot 2.x框架
- 使用Spring Security进行安全控制
- 使用MyBatis或JPA进行数据持久化
- RESTful API设计
- 使用JWT进行用户认证

### 4.3 数据库约束
- 使用MySQL 5.7或8.0
- 字符集使用utf8mb4
- 数据表设计遵循第三范式
- 关键字段建立索引优化查询

### 4.4 部署约束
- 前端部署在Nginx服务器
- 后端以jar包形式部署
- 数据库独立部署
- 支持Docker容器化部署

## 5. 数据模型约束

### 5.1 用户表（user）
- id: 主键，自增
- username: 用户名，唯一
- password: 密码（加密存储）
- email: 邮箱
- nickname: 昵称
- avatar: 头像URL
- role: 用户角色（user/admin）
- create_time: 创建时间

### 5.2 题目表（problem）
- id: 主键，自增
- title: 题目标题
- description: 题目描述
- type: 题目类型（单选：single，多选：multiple）
- options: 题目选项（JSON格式存储）
- answer: 正确答案（单选为单个选项，多选为选项数组）
- analysis: 答案解析
- difficulty: 难度等级（简单/中等/困难）
- tags: 题目标签（JSON格式）
- create_time: 创建时间

### 5.3 提交记录表（submission）
- id: 主键，自增
- user_id: 用户ID
- problem_id: 题目ID
- user_answer: 用户答案
- is_correct: 是否正确
- submit_time: 提交时间

### 5.4 考试记录表（exam_record）
- id: 主键，自增
- user_id: 用户ID
- title: 考试标题
- question_ids: 考试题目ID列表（JSON格式）
- score: 考试得分
- start_time: 开始时间
- end_time: 结束时间
- duration: 考试时长（分钟）
- create_time: 创建时间

### 5.5 错题表（wrong_problem）
- id: 主键，自增
- user_id: 用户ID
- problem_id: 题目ID
- user_answer: 用户答案
- create_time: 创建时间
- update_time: 更新时间

## 6. 接口约束

### 6.1 RESTful API规范
- 使用HTTP动词表示操作类型（GET、POST、PUT、DELETE）
- 使用名词复数形式表示资源集合
- 使用HTTP状态码表示操作结果
- API版本控制（/api/v1/）

### 6.2 认证授权
- 使用JWT Token进行用户认证
- 敏感操作需要管理员权限
- Token过期时间：24小时

### 6.3 数据格式
- 请求和响应数据格式：JSON
- 日期时间格式：ISO8601标准（yyyy-MM-dd'T'HH:mm:ss.SSSZ）
- 字符编码：UTF-8

## 7. 开发约束

### 7.1 代码规范
- Java代码遵循Google Java Style Guide
- TypeScript代码遵循Angular Style Guide
- 数据库命名规范：小写字母，下划线分隔
- 提交代码前必须通过代码检查工具

### 7.2 版本控制
- 使用Git进行版本控制
- 分支管理：master（生产环境）、develop（开发环境）、feature（功能分支）
- 提交信息遵循Angular Commit Message Conventions

### 7.3 测试要求
- 单元测试覆盖率不低于80%
- API接口测试
- 前端组件测试
- 集成测试

## 8. 项目管理约束

### 8.1 开发周期
- 需求分析：1周
- 系统设计：1周
- 前端开发：3周
- 后端开发：3周
- 测试与调试：2周
- 部署上线：1周

### 8.2 里程碑
- M1：完成系统架构设计和数据库设计
- M2：完成用户管理模块开发
- M3：完成题目管理模块开发
- M4：完成刷题模块核心功能开发
- M5：完成系统测试和优化

### 8.3 风险控制
- 技术风险：题库数据量大时的性能优化
- 进度风险：合理安排开发任务，预留缓冲时间
- 质量风险：严格执行代码审查和测试流程