package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class CompatibilityResponse {
    private boolean compatible;
    private List<String> conflicts;
}
