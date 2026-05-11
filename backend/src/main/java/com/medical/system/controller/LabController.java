package com.medical.system.controller;

import com.medical.system.dto.*;
import com.medical.system.entity.User;
import com.medical.system.service.LabService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lab")
@RequiredArgsConstructor
@Tag(name = "Laboratory", description = "Лабораторный модуль: направления и результаты анализов")
public class LabController {

    private final LabService labService;

    @GetMapping("/orders")
    @Operation(summary = "Список направлений", description = "Фильтрация по пациенту и статусу")
    public ResponseEntity<List<LabOrderDto>> getOrders(
            @RequestParam(required = false) Long patientId,
            @RequestParam(required = false) String status) {
        return ResponseEntity.ok(labService.getOrders(patientId, status));
    }

    @GetMapping("/orders/{id}")
    @Operation(summary = "Направление по ID")
    public ResponseEntity<LabOrderDto> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(labService.getOrderById(id));
    }

    @PostMapping("/orders")
    @Operation(summary = "Создание направления на анализ")
    public ResponseEntity<LabOrderDto> createOrder(@Valid @RequestBody LabOrderRequest request,
                                                   @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(labService.createOrder(request, user));
    }

    @PostMapping("/orders/{orderId}/results")
    @Operation(summary = "Загрузка результатов анализов", description = "Внесение данных лаборантом")
    public ResponseEntity<List<LabResultDto>> uploadResults(@PathVariable Long orderId,
                                                           @Valid @RequestBody LabResultRequest request,
                                                           @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(labService.uploadResults(orderId, request, user));
    }

    @PatchMapping("/orders/{orderId}/status")
    @Operation(summary = "Изменение статуса направления")
    public ResponseEntity<LabOrderDto> updateStatus(@PathVariable Long orderId,
                                                    @Valid @RequestBody StatusRequest request,
                                                    @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(labService.updateStatus(orderId, request.getStatus(), user));
    }

    @PostMapping("/orders/{orderId}/assign")
    @Operation(summary = "Взять направление в работу", description = "Назначение ответственного лаборанта")
    public ResponseEntity<LabOrderDto> assignToLabTech(@PathVariable Long orderId,
                                                       @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(labService.assignToLabTech(orderId, user));
    }
}
