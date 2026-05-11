package com.medical.system.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "lab_results")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class LabResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lab_order_id", nullable = false)
    private LabOrder labOrder;

    @Column(nullable = false)
    private String parameter;

    @Column(nullable = false)
    private String value;

    private String unit;

    @Column(name = "reference_range")
    private String referenceRange;

    @Column(name = "is_critical")
    @Builder.Default
    private Boolean isCritical = false;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "uploaded_by")
    private String uploadedBy;

    @Column(name = "uploaded_at")
    @Builder.Default
    private LocalDateTime uploadedAt = LocalDateTime.now();
}
