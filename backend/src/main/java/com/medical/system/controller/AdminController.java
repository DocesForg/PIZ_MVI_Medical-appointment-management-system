package com.medical.system.controller;

import com.medical.system.dto.*;
import com.medical.system.entity.User;
import com.medical.system.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Administration", description = "Управление персоналом, аудит и статистика")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/staff")
    @Operation(summary = "Список персонала")
    public ResponseEntity<List<UserDto>> getStaff() {
        return ResponseEntity.ok(adminService.getStaff());
    }

    @GetMapping("/users")
    @Operation(summary = "Список всех пользователей", description = "Просмотр всех пользователей всех ролей с полной информацией (пароли не возвращаются)")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @DeleteMapping("/users/{id}")
    @Operation(summary = "Удаление пользователя")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id,
                                           @AuthenticationPrincipal User user) {
        adminService.deleteUser(id, user);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear/all")
    @Operation(summary = "Удалить все данные", description = "Удаляет всех пациентов, всех сотрудников (кроме админов), все направления и все лабораторные исследования")
    public ResponseEntity<Void> clearAllData(@AuthenticationPrincipal User user) {
        adminService.clearAllData(user);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear/patients")
    @Operation(summary = "Удалить всех пациентов")
    public ResponseEntity<Void> clearPatients(@AuthenticationPrincipal User user) {
        adminService.clearPatients(user);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear/staff")
    @Operation(summary = "Удалить всех сотрудников")
    public ResponseEntity<Void> clearStaff(@AuthenticationPrincipal User user) {
        adminService.clearStaff(user);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear/lab-orders")
    @Operation(summary = "Удалить все направления")
    public ResponseEntity<Void> clearLabOrders(@AuthenticationPrincipal User user) {
        adminService.clearLabOrders(user);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear/prescriptions")
    @Operation(summary = "Удалить все назначения")
    public ResponseEntity<Void> clearPrescriptions(@AuthenticationPrincipal User user) {
        adminService.clearPrescriptions(user);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/staff")
    @Operation(summary = "Создание учётной записи сотрудника")
    public ResponseEntity<UserDto> createStaff(@Valid @RequestBody StaffRequest request,
                                               @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(adminService.createStaff(request, user));
    }

    @PutMapping("/staff/{id}")
    @Operation(summary = "Обновление данных сотрудника")
    public ResponseEntity<UserDto> updateStaff(@PathVariable Long id,
                                               @Valid @RequestBody StaffRequest request,
                                               @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(adminService.updateStaff(id, request, user));
    }

    @GetMapping("/audit-logs")
    @Operation(summary = "Журнал аудита", description = "Логирование всех действий в системе")
    public ResponseEntity<List<AuditLogDto>> getAuditLogs(@RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(adminService.getAuditLogs(userId));
    }

    @GetMapping("/stats")
    @Operation(summary = "Статистика системы")
    public ResponseEntity<StatsDto> getStats() {
        return ResponseEntity.ok(adminService.getStats());
    }
}
