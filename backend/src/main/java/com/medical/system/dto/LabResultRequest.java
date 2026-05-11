package com.medical.system.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.List;

@Data
public class LabResultRequest {
    private List<ResultEntry> results;

    @Data
    public static class ResultEntry {
        @NotBlank
        private String parameter;
        @NotBlank
        private String value;
        private String unit;
        private String referenceRange;
        private Boolean isCritical;
        private String notes;
    }
}
