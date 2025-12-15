# 在线刷题系统

## 项目介绍

这是一个基于Angular + Java + MySQL的在线刷题系统。

## 技术栈

- 前端：Angular 14
- 后端：Java Spring Boot 2.7
- 数据库：MySQL 8.0

## 目录结构

```
exam/
├── frontend/     # Angular前端项目
├── backend/      # Java后端项目
├── database/     # 数据库脚本
└── docs/         # 文档
```

## 开发环境

- Node.js >= 14
- Angular CLI >= 14
- Java >= 8
- MySQL >= 5.7
- Maven >= 3.6

## 安装与运行

### 数据库
1. 创建数据库：`create database exam_system;`
2. 执行数据库脚本

### 后端
1. 修改数据库连接配置
2. 运行：`mvn spring-boot:run`

### 前端
1. 安装依赖：`npm install`
2. 运行：`ng serve`

## 文档

- [需求约束文档](docs/requirements.md)