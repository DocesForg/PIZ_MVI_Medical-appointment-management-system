package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class MedicationDto {
    private Long id;
    private String name;
    private String inn;
    private String form;
    private String contraindications;
    private List<String> interactions;
}
