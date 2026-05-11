package com.medical.system.repository;

import com.medical.system.entity.LabOrder;
import com.medical.system.entity.LabOrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LabOrderRepository extends JpaRepository<LabOrder, Long> {
    List<LabOrder> findByPatientId(Long patientId);
    List<LabOrder> findByStatus(LabOrderStatus status);
    List<LabOrder> findByPatientIdAndStatus(Long patientId, LabOrderStatus status);
    long countByStatus(LabOrderStatus status);
}
