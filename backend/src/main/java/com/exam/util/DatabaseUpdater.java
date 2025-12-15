package com.exam.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class DatabaseUpdater {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/exam_system?useUnicode=true&characterEncoding=utf8&useSSL=false&serverTimezone=GMT%2B8";
        String username = "root";
        String password = "root";
        
        try {
            // 加载MySQL JDBC驱动
            Class.forName("com.mysql.cj.jdbc.Driver");
            
            // 建立连接
            Connection connection = DriverManager.getConnection(url, username, password);
            
            // 更新admin用户的密码
            String updateSql = "UPDATE user SET password = ? WHERE username = ?";
            PreparedStatement statement = connection.prepareStatement(updateSql);
            statement.setString(1, "$2a$10$4Avi2ooJyf3O9FmoZbVPI.hdsexncoM8oXhR3t8gjVWR2Fxa650H6"); // BCrypt加密的密码
            statement.setString(2, "admin");
            
            int rowsAffected = statement.executeUpdate();
            if (rowsAffected > 0) {
                System.out.println("成功更新admin用户的密码");
            } else {
                System.out.println("未找到admin用户");
            }
            
            // 关闭连接
            statement.close();
            connection.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}