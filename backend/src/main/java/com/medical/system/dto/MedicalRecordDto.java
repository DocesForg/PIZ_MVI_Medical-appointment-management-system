package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;

@Data
@Builder
public class MedicalRecordDto {
    private Long id;
    private Long patientId;
    private LocalDate date;
    private String diagnosis;
    private String notes;
    private String doctorName;
}
