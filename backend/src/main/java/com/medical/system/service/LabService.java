package com.medical.system.service;

import com.medical.system.dto.LabOrderDto;
import com.medical.system.dto.LabOrderRequest;
import com.medical.system.dto.LabResultDto;
import com.medical.system.dto.LabResultRequest;
import com.medical.system.entity.*;
import com.medical.system.repository.LabOrderRepository;
import com.medical.system.repository.LabResultRepository;
import com.medical.system.repository.PatientRepository;
import com.medical.system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LabService {

    private final LabOrderRepository labOrderRepository;
    private final LabResultRepository labResultRepository;
    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final AuditService auditService;
    private final NotificationService notificationService;

    public List<LabOrderDto> getOrders(Long patientId, String status) {
        List<LabOrder> orders;
        if (patientId != null && status != null) {
            orders = labOrderRepository.findByPatientIdAndStatus(patientId, LabOrderStatus.valueOf(status));
        } else if (patientId != null) {
            orders = labOrderRepository.findByPatientId(patientId);
        } else if (status != null) {
            orders = labOrderRepository.findByStatus(LabOrderStatus.valueOf(status));
        } else {
            orders = labOrderRepository.findAll();
        }
        return orders.stream().map(this::toDto).toList();
    }

    public LabOrderDto getOrderById(Long id) {
        LabOrder order = labOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lab order not found"));
        return toDto(order);
    }

    public LabOrderDto createOrder(LabOrderRequest request, User currentUser) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        LabOrder order = LabOrder.builder()
                .patient(patient)
                .doctor(currentUser)
                .testType(request.getTestType())
                .notes(request.getNotes())
                .status(LabOrderStatus.PENDING)
                .build();

        order = labOrderRepository.save(order);
        
        // Notify all lab technicians about the new order
        List<User> labTechs = userRepository.findByRoleIn(List.of(Role.LAB_TECH));
        for (User labTech : labTechs) {
            String message = "Новое направление на исследование: " + request.getTestType() + 
                           " для пациента " + patient.getFullName() + 
                           " от врача " + currentUser.getFullName();
            notificationService.send(labTech, message, NotificationType.LAB_ORDER_CREATED);
        }
        
        auditService.log(currentUser, "CREATE", "LabOrder", order.getId(),
                "Created lab order for: " + patient.getFullName());
        return toDto(order);
    }

    public List<LabResultDto> uploadResults(Long orderId, LabResultRequest request, User currentUser) {
        LabOrder order = labOrderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Lab order not found"));

        // Only the assigned lab tech can upload results
        if (order.getAssignedLabTech() != null && !order.getAssignedLabTech().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Only the assigned lab technician can upload results for this order");
        }

        List<LabResult> results = request.getResults().stream().map(entry -> LabResult.builder()
                .labOrder(order)
                .parameter(entry.getParameter())
                .value(entry.getValue())
                .unit(entry.getUnit())
                .referenceRange(entry.getReferenceRange())
                .isCritical(entry.getIsCritical() != null ? entry.getIsCritical() : false)
                .notes(entry.getNotes())
                .uploadedBy(currentUser.getFullName())
                .build()
        ).toList();

        List<LabResult> saved = labResultRepository.saveAll(results);

        boolean hasCritical = saved.stream().anyMatch(LabResult::getIsCritical);
        if (hasCritical) {
            order.setStatus(LabOrderStatus.CRITICAL);
        } else if (order.getStatus() == LabOrderStatus.PENDING) {
            order.setStatus(LabOrderStatus.IN_PROGRESS);
        }
        labOrderRepository.save(order);

        auditService.log(currentUser, "UPLOAD_RESULTS", "LabOrder", orderId,
                "Uploaded " + saved.size() + " results");

        return saved.stream().map(this::toResultDto).toList();
    }

    public LabOrderDto updateStatus(Long orderId, String status, User currentUser) {
        LabOrder order = labOrderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Lab order not found"));
        
        // Only the assigned lab tech can complete the order
        if ("COMPLETED".equals(status) && order.getAssignedLabTech() != null 
            && !order.getAssignedLabTech().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Only the assigned lab technician can complete this order");
        }
        
        order.setStatus(LabOrderStatus.valueOf(status));
        if ("COMPLETED".equals(status)) {
            order.setCompletedAt(LocalDateTime.now());
            
            // Notify the doctor who created the order
            User doctor = order.getDoctor();
            if (doctor != null) {
                String message = "Исследование завершено: " + order.getTestType() + 
                               " для пациента " + order.getPatient().getFullName();
                notificationService.send(doctor, message, NotificationType.LAB_READY);
            }
        }
        order = labOrderRepository.save(order);
        auditService.log(currentUser, "UPDATE_STATUS", "LabOrder", orderId, "Status changed to: " + status);
        return toDto(order);
    }

    public LabOrderDto assignToLabTech(Long orderId, User currentUser) {
        LabOrder order = labOrderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Lab order not found"));
        
        if (!currentUser.getRole().equals(com.medical.system.entity.Role.LAB_TECH)) {
            throw new RuntimeException("Only lab technicians can take orders");
        }
        
        order.setAssignedLabTech(currentUser);
        order.setStatus(LabOrderStatus.IN_PROGRESS);
        order = labOrderRepository.save(order);
        auditService.log(currentUser, "ASSIGN_LAB_TECH", "LabOrder", orderId, 
                "Assigned to: " + currentUser.getFullName());
        return toDto(order);
    }

    private LabOrderDto toDto(LabOrder o) {
        List<LabResultDto> results = o.getResults() != null
                ? o.getResults().stream().map(this::toResultDto).toList()
                : List.of();
        return LabOrderDto.builder()
                .id(o.getId())
                .patientId(o.getPatient().getId())
                .patientName(o.getPatient().getFullName())
                .doctorId(o.getDoctor().getId())
                .doctorName(o.getDoctor().getFullName())
                .testType(o.getTestType())
                .status(o.getStatus())
                .createdAt(o.getCreatedAt())
                .completedAt(o.getCompletedAt())
                .notes(o.getNotes())
                .results(results)
                .assignedLabTechName(o.getAssignedLabTech() != null ? o.getAssignedLabTech().getFullName() : null)
                .build();
    }

    private LabResultDto toResultDto(LabResult r) {
        return LabResultDto.builder()
                .id(r.getId())
                .labOrderId(r.getLabOrder().getId())
                .parameter(r.getParameter())
                .value(r.getValue())
                .unit(r.getUnit())
                .referenceRange(r.getReferenceRange())
                .isCritical(r.getIsCritical())
                .notes(r.getNotes())
                .uploadedBy(r.getUploadedBy())
                .uploadedAt(r.getUploadedAt())
                .build();
    }
}
