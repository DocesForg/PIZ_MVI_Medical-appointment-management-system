package com.medical.system.service;

import com.medical.system.dto.MedicationDto;
import com.medical.system.entity.Medication;
import com.medical.system.repository.MedicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MedicationService {

    private final MedicationRepository medicationRepository;

    public List<MedicationDto> getAll() {
        return medicationRepository.findAll().stream().map(this::toDto).toList();
    }

    public MedicationDto getById(Long id) {
        return toDto(medicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medication not found")));
    }

    public List<MedicationDto> search(String query) {
        return medicationRepository.search(query).stream().map(this::toDto).toList();
    }

    private MedicationDto toDto(Medication m) {
        List<String> interactions = m.getInteractions() != null && !m.getInteractions().isBlank()
                ? Arrays.asList(m.getInteractions().split(";"))
                : List.of();
        return MedicationDto.builder()
                .id(m.getId())
                .name(m.getName())
                .inn(m.getInn())
                .form(m.getForm())
                .contraindications(m.getContraindications())
                .interactions(interactions)
                .build();
    }
}
