package com.exam.util;

import java.io.BufferedReader;
import java.io.FileReader;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class DatabaseInitializer {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306?useUnicode=true&characterEncoding=utf8&useSSL=false&serverTimezone=GMT%2B8";
        String username = "root";
        String password = "root";
        String scriptPath = "e:/Annan/practise/exam/database/schema.sql";
        
        try {
            // 加载MySQL JDBC驱动
            Class.forName("com.mysql.cj.jdbc.Driver");
            
            // 建立连接
            Connection connection = DriverManager.getConnection(url, username, password);
            
            // 读取并执行SQL脚本
            BufferedReader reader = new BufferedReader(new FileReader(scriptPath));
            StringBuilder script = new StringBuilder();
            String line;
            
            while ((line = reader.readLine()) != null) {
                script.append(line).append("\n");
            }
            
            // 分割并执行每个SQL语句
            String[] statements = script.toString().split(";");
            Statement statement = connection.createStatement();
            
            for (String sql : statements) {
                sql = sql.trim();
                if (!sql.isEmpty()) {
                    try {
                        statement.executeUpdate(sql);
                        System.out.println("执行成功: " + sql.substring(0, Math.min(sql.length(), 50)) + "...");
                    } catch (Exception e) {
                        System.out.println("执行失败: " + sql.substring(0, Math.min(sql.length(), 50)) + "... - " + e.getMessage());
                    }
                }
            }
            
            // 关闭连接
            statement.close();
            connection.close();
            reader.close();
            
            System.out.println("数据库初始化完成");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}