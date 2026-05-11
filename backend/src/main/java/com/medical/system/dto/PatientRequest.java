package com.medical.system.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDate;

@Data
public class PatientRequest {
    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotNull(message = "Birth date is required")
    private LocalDate birthDate;

    @NotBlank(message = "Policy number is required")
    private String policyNumber;

    @NotBlank(message = "Phone is required")
    private String phone;

    private String email;
    private String address;
    private Long doctorId;
    private Long userId;
}
