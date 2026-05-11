package com.medical.system.service;

import com.medical.system.dto.*;
import com.medical.system.entity.Role;
import com.medical.system.entity.User;
import com.medical.system.repository.AuditLogRepository;
import com.medical.system.repository.LabOrderRepository;
import com.medical.system.repository.MedicalRecordRepository;
import com.medical.system.repository.PatientRepository;
import com.medical.system.repository.PrescriptionRepository;
import com.medical.system.repository.UserRepository;
import com.medical.system.entity.LabOrderStatus;
import com.medical.system.entity.PrescriptionStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final PrescriptionRepository prescriptionRepository;
    private final LabOrderRepository labOrderRepository;
    private final MedicalRecordRepository medicalRecordRepository;
    private final AuditLogRepository auditLogRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuditService auditService;

    public List<UserDto> getStaff() {
        return userRepository.findByRoleIn(List.of(Role.DOCTOR, Role.LAB_TECH, Role.ADMIN))
                .stream().map(this::toDto).toList();
    }

    public List<UserDto> getAllUsers() {
        return userRepository.findAll()
                .stream().map(this::toDto).toList();
    }

    public void clearAllData(User currentUser) {
        // Сначала удаляем зависимости, затем основные данные
        clearPrescriptions(currentUser);
        clearLabOrders(currentUser);
        clearPatients(currentUser);
        clearStaff(currentUser);
        auditService.log(currentUser, "CLEAR_ALL", "System", 0L, "Cleared all data");
    }

    public void clearPatients(User currentUser) {
        // Сначала удаляем все зависимости в правильном порядке, чтобы избежать нарушений FK
        prescriptionRepository.deleteAll();
        medicalRecordRepository.deleteAll();
        labOrderRepository.deleteAll();
        patientRepository.deleteAll();
        auditService.log(currentUser, "CLEAR", "Patients", 0L, "Cleared all patients");
    }

    public void clearStaff(User currentUser) {
        List<User> staff = userRepository.findByRoleIn(List.of(Role.DOCTOR, Role.LAB_TECH));
        for (User user : staff) {
            userRepository.delete(user);
        }
        auditService.log(currentUser, "CLEAR", "Staff", 0L, "Cleared all staff");
    }

    public void clearLabOrders(User currentUser) {
        labOrderRepository.deleteAll();
        auditService.log(currentUser, "CLEAR", "LabOrders", 0L, "Cleared all lab orders");
    }

    public void clearPrescriptions(User currentUser) {
        prescriptionRepository.deleteAll();
        auditService.log(currentUser, "CLEAR", "Prescriptions", 0L, "Cleared all prescriptions");
    }

    public void deleteUser(Long id, User currentUser) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        userRepository.delete(user);
        auditService.log(currentUser, "DELETE", "User", user.getId(), "Deleted user: " + user.getUsername());
    }

    public UserDto createStaff(StaffRequest request, User currentUser) {
        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .email(request.getEmail())
                .role(request.getRole())
                .specialization(request.getSpecialization())
                .isActive(request.getIsActive())
                .build();
        user = userRepository.save(user);
        auditService.log(currentUser, "CREATE", "Staff", user.getId(), "Created staff: " + user.getFullName());
        return toDto(user);
    }

    public UserDto updateStaff(Long id, StaffRequest request, User currentUser) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setUsername(request.getUsername());
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());
        user.setSpecialization(request.getSpecialization());
        user.setIsActive(request.getIsActive());
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        user = userRepository.save(user);
        auditService.log(currentUser, "UPDATE", "Staff", user.getId(), "Updated staff: " + user.getFullName());
        return toDto(user);
    }

    public List<AuditLogDto> getAuditLogs(Long userId) {
        var logs = userId != null
                ? auditLogRepository.findByUserIdOrderByTimestampDesc(userId)
                : auditLogRepository.findAllByOrderByTimestampDesc();
        return logs.stream().map(l -> AuditLogDto.builder()
                .id(l.getId())
                .userId(l.getUserId())
                .username(l.getUsername())
                .action(l.getAction())
                .entity(l.getEntity())
                .entityId(l.getEntityId())
                .details(l.getDetails())
                .timestamp(l.getTimestamp())
                .build()
        ).toList();
    }

    public StatsDto getStats() {
        return StatsDto.builder()
                .totalPatients(patientRepository.count())
                .activePrescriptions(prescriptionRepository.countByStatus(PrescriptionStatus.ACTIVE))
                .pendingLabs(labOrderRepository.countByStatus(LabOrderStatus.PENDING))
                .staffCount(userRepository.countByRoleIn(List.of(Role.DOCTOR, Role.LAB_TECH, Role.ADMIN)))
                .build();
    }

    private UserDto toDto(User u) {
        return UserDto.builder()
                .id(u.getId())
                .username(u.getUsername())
                .fullName(u.getFullName())
                .email(u.getEmail())
                .role(u.getRole())
                .specialization(u.getSpecialization())
                .isActive(u.getIsActive())
                .password(null)  // Не возвращаем пароль в целях безопасности
                .build();
    }
}
