package com.medical.system.dto;

import com.medical.system.entity.LabOrderStatus;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class LabOrderDto {
    private Long id;
    private Long patientId;
    private String patientName;
    private Long doctorId;
    private String doctorName;
    private String testType;
    private LabOrderStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime completedAt;
    private String notes;
    private List<LabResultDto> results;
    private String assignedLabTechName;
}
