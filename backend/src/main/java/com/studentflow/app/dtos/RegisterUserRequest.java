package com.studentflow.app.dtos;

import lombok.Data;

@Data
public class RegisterUserRequest {
    private String email;
    private String password;
}
