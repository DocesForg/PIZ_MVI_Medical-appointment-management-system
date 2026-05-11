package com.medical.system.controller;

import com.medical.system.dto.MedicalRecordDto;
import com.medical.system.dto.MedicalRecordRequest;
import com.medical.system.dto.PatientDto;
import com.medical.system.dto.PatientRequest;
import com.medical.system.entity.User;
import com.medical.system.service.PatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
@Tag(name = "Patients", description = "Управление пациентами и медицинскими картами")
public class PatientController {

    private final PatientService patientService;

    @GetMapping
    @Operation(summary = "Список пациентов")
    public ResponseEntity<List<PatientDto>> getAll() {
        return ResponseEntity.ok(patientService.getAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Карта пациента по ID")
    public ResponseEntity<PatientDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(patientService.getById(id));
    }

    @PostMapping
    @Operation(summary = "Регистрация нового пациента")
    public ResponseEntity<PatientDto> create(@Valid @RequestBody PatientRequest request,
                                             @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(patientService.create(request, user));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Обновление данных пациента")
    public ResponseEntity<PatientDto> update(@PathVariable Long id,
                                             @Valid @RequestBody PatientRequest request,
                                             @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(patientService.update(id, request, user));
    }

    @GetMapping("/me")
    @Operation(summary = "Медицинская карта текущего пользователя-пациента")
    public ResponseEntity<PatientDto> getMyPatient(@AuthenticationPrincipal User user) {
        return patientService.getByUserId(user.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{patientId}/records")
    @Operation(summary = "Медицинская карта пациента")
    public ResponseEntity<List<MedicalRecordDto>> getMedicalRecords(@PathVariable Long patientId) {
        return ResponseEntity.ok(patientService.getMedicalRecords(patientId));
    }

    @PostMapping("/{patientId}/records")
    @Operation(summary = "Создание записи в медицинской карте", description = "Только для врачей")
    public ResponseEntity<MedicalRecordDto> createMedicalRecord(@PathVariable Long patientId,
                                                                @Valid @RequestBody MedicalRecordRequest request,
                                                                @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(patientService.createMedicalRecord(patientId, request, user));
    }

    @PutMapping("/records/{recordId}")
    @Operation(summary = "Редактирование записи в медицинской карте", description = "Только для врача, создавшего запись")
    public ResponseEntity<MedicalRecordDto> updateMedicalRecord(@PathVariable Long recordId,
                                                                @Valid @RequestBody MedicalRecordRequest request,
                                                                @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(patientService.updateMedicalRecord(recordId, request, user));
    }
}
