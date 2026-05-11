package com.medical.system.dto;

import com.medical.system.entity.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserDto {
    private Long id;
    private String username;
    private String fullName;
    private String email;
    private Role role;
    private String specialization;
    private Boolean isActive;
    private String password;
}
