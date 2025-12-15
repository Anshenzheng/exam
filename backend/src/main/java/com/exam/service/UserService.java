package com.exam.service;

import com.exam.entity.User;
import com.exam.dto.UserDTO;
import java.util.List;
import java.util.Optional;

public interface UserService {
    User createUser(UserDTO userDTO);
    Optional<User> findByUsername(String username);
    Optional<User> findById(Long id);
    List<User> findAll();
    User updateUser(Long id, UserDTO userDTO);
    void deleteUser(Long id);
    boolean existsByUsername(String username);
}