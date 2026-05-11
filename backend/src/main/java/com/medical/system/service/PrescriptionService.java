package com.medical.system.service;

import com.medical.system.dto.CompatibilityResponse;
import com.medical.system.dto.PrescriptionDto;
import com.medical.system.dto.PrescriptionRequest;
import com.medical.system.entity.*;
import com.medical.system.repository.MedicationRepository;
import com.medical.system.repository.PatientRepository;
import com.medical.system.repository.PrescriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;
    private final PatientRepository patientRepository;
    private final MedicationRepository medicationRepository;
    private final AuditService auditService;
    private final NotificationService notificationService;

    public List<PrescriptionDto> getAll(Long patientId, String status) {
        List<Prescription> prescriptions;
        if (patientId != null && status != null) {
            prescriptions = prescriptionRepository.findByPatientIdAndStatus(patientId, PrescriptionStatus.valueOf(status));
        } else if (patientId != null) {
            prescriptions = prescriptionRepository.findByPatientId(patientId);
        } else if (status != null) {
            prescriptions = prescriptionRepository.findByStatus(PrescriptionStatus.valueOf(status));
        } else {
            prescriptions = prescriptionRepository.findAll();
        }
        return prescriptions.stream().map(this::toDto).toList();
    }

    public PrescriptionDto getById(Long id) {
        return toDto(prescriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prescription not found")));
    }

    public PrescriptionDto create(PrescriptionRequest request, User currentUser) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        Medication medication = medicationRepository.findById(request.getMedicationId())
                .orElseThrow(() -> new RuntimeException("Medication not found"));

        if (patient.getDoctor() == null) {
            patient.setDoctor(currentUser);
            patientRepository.save(patient);
        }

        Prescription prescription = Prescription.builder()
                .patient(patient)
                .doctor(currentUser)
                .medication(medication)
                .dosage(request.getDosage())
                .frequency(request.getFrequency())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .notes(request.getNotes())
                .status(PrescriptionStatus.ACTIVE)
                .build();

        prescription = prescriptionRepository.save(prescription);

        if (patient.getUser() != null) {
            String message = "Новое назначение: " + medication.getName() + " (" + request.getDosage() + ") от врача " + currentUser.getFullName();
            notificationService.send(patient.getUser(), message, NotificationType.PRESCRIPTION);
        }

        auditService.log(currentUser, "CREATE", "Prescription", prescription.getId(),
                "Created prescription for patient: " + patient.getFullName());
        return toDto(prescription);
    }

    public PrescriptionDto updateStatus(Long id, String status, User currentUser) {
        Prescription prescription = prescriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prescription not found"));
        prescription.setStatus(PrescriptionStatus.valueOf(status));
        prescription = prescriptionRepository.save(prescription);
        auditService.log(currentUser, "UPDATE_STATUS", "Prescription", prescription.getId(),
                "Status changed to: " + status);
        return toDto(prescription);
    }

    public CompatibilityResponse checkCompatibility(Long patientId, Long medicationId) {
        Medication newMedication = medicationRepository.findById(medicationId)
                .orElseThrow(() -> new RuntimeException("Medication not found"));

        List<Prescription> activePrescriptions = prescriptionRepository
                .findByPatientIdAndStatusIn(patientId, List.of(PrescriptionStatus.ACTIVE));

        List<String> conflicts = new ArrayList<>();
        List<String> newInteractions = newMedication.getInteractions() != null
                ? Arrays.asList(newMedication.getInteractions().split(";"))
                : List.of();

        for (Prescription existing : activePrescriptions) {
            String existingName = existing.getMedication().getName();
            for (String interaction : newInteractions) {
                if (interaction.trim().toLowerCase().contains(existingName.toLowerCase())) {
                    conflicts.add(newMedication.getName() + " конфликтует с " + existingName + ": " + interaction.trim());
                }
            }
        }

        return CompatibilityResponse.builder()
                .compatible(conflicts.isEmpty())
                .conflicts(conflicts)
                .build();
    }

    private PrescriptionDto toDto(Prescription p) {
        return PrescriptionDto.builder()
                .id(p.getId())
                .patientId(p.getPatient().getId())
                .patientName(p.getPatient().getFullName())
                .doctorId(p.getDoctor().getId())
                .doctorName(p.getDoctor().getFullName())
                .medicationId(p.getMedication().getId())
                .medicationName(p.getMedication().getName())
                .dosage(p.getDosage())
                .frequency(p.getFrequency())
                .startDate(p.getStartDate())
                .endDate(p.getEndDate())
                .status(p.getStatus())
                .notes(p.getNotes())
                .createdAt(p.getCreatedAt())
                .build();
    }
}
