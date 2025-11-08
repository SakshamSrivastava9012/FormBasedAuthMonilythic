package com.saksham.dto;

import lombok.Data;

@Data
public class SignupRequest {
    private String username;
    private String password;
    private String role; // optional (default: ROLE_USER)
}
