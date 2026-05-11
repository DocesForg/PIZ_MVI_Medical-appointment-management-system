package com.medical.system.controller;

import com.medical.system.dto.MedicationDto;
import com.medical.system.service.MedicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medications")
@RequiredArgsConstructor
@Tag(name = "Medications", description = "Справочник препаратов")
public class MedicationController {

    private final MedicationService medicationService;

    @GetMapping
    @Operation(summary = "Все препараты")
    public ResponseEntity<List<MedicationDto>> getAll() {
        return ResponseEntity.ok(medicationService.getAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Препарат по ID")
    public ResponseEntity<MedicationDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(medicationService.getById(id));
    }

    @GetMapping("/search")
    @Operation(summary = "Поиск препаратов", description = "Поиск по названию или МНН")
    public ResponseEntity<List<MedicationDto>> search(@RequestParam String q) {
        return ResponseEntity.ok(medicationService.search(q));
    }
}
