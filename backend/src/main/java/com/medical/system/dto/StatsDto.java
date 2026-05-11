package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class StatsDto {
    private long totalPatients;
    private long activePrescriptions;
    private long pendingLabs;
    private long staffCount;
}
