package com.medical.system.repository;

import com.medical.system.entity.Prescription;
import com.medical.system.entity.PrescriptionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByPatientId(Long patientId);
    List<Prescription> findByStatus(PrescriptionStatus status);
    List<Prescription> findByPatientIdAndStatus(Long patientId, PrescriptionStatus status);
    long countByStatus(PrescriptionStatus status);
    List<Prescription> findByPatientIdAndStatusIn(Long patientId, List<PrescriptionStatus> statuses);
}
