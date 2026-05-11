package com.medical.system.dto;

import com.medical.system.entity.NotificationType;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class NotificationDto {
    private Long id;
    private Long userId;
    private String message;
    private NotificationType type;
    private Boolean read;
    private LocalDateTime createdAt;
}
