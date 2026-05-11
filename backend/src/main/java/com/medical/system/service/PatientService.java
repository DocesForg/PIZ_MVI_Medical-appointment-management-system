package com.medical.system.service;

import com.medical.system.dto.MedicalRecordDto;
import com.medical.system.dto.MedicalRecordRequest;
import com.medical.system.dto.PatientDto;
import com.medical.system.dto.PatientRequest;
import com.medical.system.entity.MedicalRecord;
import com.medical.system.entity.Patient;
import com.medical.system.entity.User;
import com.medical.system.repository.MedicalRecordRepository;
import com.medical.system.repository.PatientRepository;
import com.medical.system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final MedicalRecordRepository medicalRecordRepository;
    private final AuditService auditService;

    public List<PatientDto> getAll() {
        return patientRepository.findAll().stream().map(this::toDto).toList();
    }

    public PatientDto getById(Long id) {
        return toDto(patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found")));
    }

    public Optional<PatientDto> getByUserId(Long userId) {
        return patientRepository.findByUserId(userId).map(this::toDto);
    }

    public PatientDto create(PatientRequest request, User currentUser) {
        Patient patient = Patient.builder()
                .fullName(request.getFullName())
                .birthDate(request.getBirthDate())
                .policyNumber(request.getPolicyNumber())
                .phone(request.getPhone())
                .email(request.getEmail())
                .address(request.getAddress())
                .build();

        if (request.getDoctorId() != null && request.getDoctorId() > 0) {
            userRepository.findById(request.getDoctorId()).ifPresent(patient::setDoctor);
        } else {
            patient.setDoctor(currentUser);
        }

        if (request.getUserId() != null && request.getUserId() > 0) {
            userRepository.findById(request.getUserId()).ifPresent(patient::setUser);
        }

        patient = patientRepository.save(patient);
        auditService.log(currentUser, "CREATE", "Patient", patient.getId(), "Created patient: " + patient.getFullName());
        return toDto(patient);
    }

    public PatientDto update(Long id, PatientRequest request, User currentUser) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        patient.setFullName(request.getFullName());
        patient.setBirthDate(request.getBirthDate());
        patient.setPolicyNumber(request.getPolicyNumber());
        patient.setPhone(request.getPhone());
        patient.setEmail(request.getEmail());
        patient.setAddress(request.getAddress());

        if (request.getDoctorId() != null && request.getDoctorId() > 0) {
            userRepository.findById(request.getDoctorId()).ifPresent(patient::setDoctor);
        }

        if (request.getUserId() != null && request.getUserId() > 0) {
            userRepository.findById(request.getUserId()).ifPresent(patient::setUser);
        }

        patient = patientRepository.save(patient);
        auditService.log(currentUser, "UPDATE", "Patient", patient.getId(), "Updated patient: " + patient.getFullName());
        return toDto(patient);
    }

    public List<MedicalRecordDto> getMedicalRecords(Long patientId) {
        return medicalRecordRepository.findByPatientIdOrderByDateDesc(patientId).stream()
                .map(r -> MedicalRecordDto.builder()
                        .id(r.getId())
                        .patientId(r.getPatient().getId())
                        .date(r.getDate())
                        .diagnosis(r.getDiagnosis())
                        .notes(r.getNotes())
                        .doctorName(r.getDoctor().getFullName())
                        .build())
                .toList();
    }

    public MedicalRecordDto createMedicalRecord(Long patientId, MedicalRecordRequest request, User currentUser) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        MedicalRecord record = MedicalRecord.builder()
                .patient(patient)
                .doctor(currentUser)
                .date(LocalDate.now())
                .diagnosis(request.getDiagnosis())
                .notes(request.getNotes())
                .build();

        record = medicalRecordRepository.save(record);
        auditService.log(currentUser, "CREATE", "MedicalRecord", record.getId(),
                "Created record for: " + patient.getFullName());
        return MedicalRecordDto.builder()
                .id(record.getId())
                .patientId(patient.getId())
                .date(record.getDate())
                .diagnosis(record.getDiagnosis())
                .notes(record.getNotes())
                .doctorName(currentUser.getFullName())
                .build();
    }

    public MedicalRecordDto updateMedicalRecord(Long recordId, MedicalRecordRequest request, User currentUser) {
        MedicalRecord record = medicalRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Medical record not found"));

        // Only the doctor who created the record can edit it
        if (!record.getDoctor().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Only the doctor who created this record can edit it");
        }

        record.setDiagnosis(request.getDiagnosis());
        record.setNotes(request.getNotes());
        record = medicalRecordRepository.save(record);
        auditService.log(currentUser, "UPDATE", "MedicalRecord", recordId,
                "Updated record for: " + record.getPatient().getFullName());
        return MedicalRecordDto.builder()
                .id(record.getId())
                .patientId(record.getPatient().getId())
                .date(record.getDate())
                .diagnosis(record.getDiagnosis())
                .notes(record.getNotes())
                .doctorName(record.getDoctor().getFullName())
                .build();
    }

    private PatientDto toDto(Patient p) {
        return PatientDto.builder()
                .id(p.getId())
                .fullName(p.getFullName())
                .birthDate(p.getBirthDate())
                .policyNumber(p.getPolicyNumber())
                .phone(p.getPhone())
                .email(p.getEmail())
                .address(p.getAddress())
                .doctorId(p.getDoctor() != null ? p.getDoctor().getId() : null)
                .doctorName(p.getDoctor() != null ? p.getDoctor().getFullName() : null)
                .userId(p.getUser() != null ? p.getUser().getId() : null)
                .registeredAt(p.getRegisteredAt())
                .build();
    }
}
