package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class AuditLogDto {
    private Long id;
    private Long userId;
    private String username;
    private String action;
    private String entity;
    private Long entityId;
    private String details;
    private LocalDateTime timestamp;
}
