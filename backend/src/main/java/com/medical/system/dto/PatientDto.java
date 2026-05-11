package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class PatientDto {
    private Long id;
    private String fullName;
    private LocalDate birthDate;
    private String policyNumber;
    private String phone;
    private String email;
    private String address;
    private Long doctorId;
    private String doctorName;
    private Long userId;
    private LocalDateTime registeredAt;
}
