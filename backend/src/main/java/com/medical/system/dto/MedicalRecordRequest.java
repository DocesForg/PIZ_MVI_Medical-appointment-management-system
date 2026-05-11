package com.medical.system.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;

@Data
public class MedicalRecordRequest {
    @NotBlank(message = "Диагноз обязателен")
    private String diagnosis;
    
    private String notes;
}
