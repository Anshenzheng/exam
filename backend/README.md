# 后端项目 (Java Spring Boot)

## 目录结构说明

```
backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── exam/
│   │   │           ├── ExamApplication.java
│   │   │           ├── config/        # 配置类
│   │   │           ├── controller/    # 控制器
│   │   │           ├── service/       # 业务逻辑层
│   │   │           ├── repository/    # 数据访问层
│   │   │           ├── entity/        # 实体类
│   │   │           └── dto/          # 数据传输对象
│   │   └── resources/
│   │       ├── application.yml
│   │       └── mapper/               # MyBatis映射文件
│   └── test/
└── pom.xml
```

## 技术选型

- Spring Boot 2.x
- Spring Security
- MyBatis
- JWT
- MySQL Driver

## 开发规范

- RESTful API 设计
- 分层架构
- 统一响应格式
- 异常处理机制