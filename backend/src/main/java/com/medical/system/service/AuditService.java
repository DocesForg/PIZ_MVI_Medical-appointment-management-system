package com.medical.system.service;

import com.medical.system.entity.AuditLog;
import com.medical.system.entity.User;
import com.medical.system.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuditService {

    private final AuditLogRepository auditLogRepository;

    @Async
    public void log(User user, String action, String entity, Long entityId, String details) {
        AuditLog log = AuditLog.builder()
                .userId(user.getId())
                .username(user.getUsername())
                .action(action)
                .entity(entity)
                .entityId(entityId)
                .details(details)
                .build();
        auditLogRepository.save(log);
    }

    public void log(String username, Long userId, String action, String entity, Long entityId, String details) {
        AuditLog log = AuditLog.builder()
                .userId(userId)
                .username(username)
                .action(action)
                .entity(entity)
                .entityId(entityId)
                .details(details)
                .build();
        auditLogRepository.save(log);
    }
}
