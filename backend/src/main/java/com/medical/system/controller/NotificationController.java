package com.medical.system.controller;

import com.medical.system.dto.NotificationDto;
import com.medical.system.entity.User;
import com.medical.system.service.NotificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@Tag(name = "Notifications", description = "Уведомления пользователей")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    @Operation(summary = "Список уведомлений текущего пользователя")
    public ResponseEntity<List<NotificationDto>> getAll(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(notificationService.getAllForUser(user.getId()));
    }

    @PatchMapping("/{id}/read")
    @Operation(summary = "Отметить уведомление прочитанным")
    public ResponseEntity<Void> markRead(@PathVariable Long id, @AuthenticationPrincipal User user) {
        notificationService.markRead(id, user.getId());
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/read-all")
    @Operation(summary = "Отметить все уведомления прочитанными")
    public ResponseEntity<Void> markAllRead(@AuthenticationPrincipal User user) {
        notificationService.markAllRead(user.getId());
        return ResponseEntity.ok().build();
    }
}
