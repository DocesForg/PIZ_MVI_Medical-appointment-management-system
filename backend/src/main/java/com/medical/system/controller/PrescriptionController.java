package com.medical.system.controller;

import com.medical.system.dto.CompatibilityResponse;
import com.medical.system.dto.PrescriptionDto;
import com.medical.system.dto.PrescriptionRequest;
import com.medical.system.dto.StatusRequest;
import com.medical.system.entity.Role;
import com.medical.system.entity.User;
import com.medical.system.service.PatientService;
import com.medical.system.service.PrescriptionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@RequiredArgsConstructor
@Tag(name = "Prescriptions", description = "Управление медицинскими назначениями")
public class PrescriptionController {

    private final PrescriptionService prescriptionService;
    private final PatientService patientService;

    @GetMapping
    @Operation(summary = "Список назначений", description = "Фильтрация по пациенту и статусу")
    public ResponseEntity<List<PrescriptionDto>> getAll(
            @RequestParam(required = false) Long patientId,
            @RequestParam(required = false) String status,
            @AuthenticationPrincipal User user) {
        Long effectivePatientId = patientId;
        if (user.getRole() == Role.PATIENT && effectivePatientId == null) {
            effectivePatientId = patientService.getByUserId(user.getId())
                    .map(p -> p.getId())
                    .orElse(-1L);
        }
        return ResponseEntity.ok(prescriptionService.getAll(effectivePatientId, status));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Назначение по ID")
    public ResponseEntity<PrescriptionDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(prescriptionService.getById(id));
    }

    @PostMapping
    @Operation(summary = "Создание назначения", description = "Создание нового медицинского назначения врачом")
    public ResponseEntity<PrescriptionDto> create(@Valid @RequestBody PrescriptionRequest request,
                                                  @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(prescriptionService.create(request, user));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Изменение статуса назначения")
    public ResponseEntity<PrescriptionDto> updateStatus(@PathVariable Long id,
                                                        @Valid @RequestBody StatusRequest request,
                                                        @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(prescriptionService.updateStatus(id, request.getStatus(), user));
    }

    @GetMapping("/check-compatibility")
    @Operation(summary = "Проверка совместимости препаратов", description = "Анализ конфликтов лекарств (паттерн Strategy)")
    public ResponseEntity<CompatibilityResponse> checkCompatibility(
            @RequestParam Long patientId,
            @RequestParam Long medicationId) {
        return ResponseEntity.ok(prescriptionService.checkCompatibility(patientId, medicationId));
    }
}
