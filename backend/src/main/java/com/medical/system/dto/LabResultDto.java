package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class LabResultDto {
    private Long id;
    private Long labOrderId;
    private String parameter;
    private String value;
    private String unit;
    private String referenceRange;
    private Boolean isCritical;
    private String notes;
    private String uploadedBy;
    private LocalDateTime uploadedAt;
}
