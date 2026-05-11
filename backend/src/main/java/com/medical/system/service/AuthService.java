package com.medical.system.service;

import com.medical.system.dto.AuthRequest;
import com.medical.system.dto.AuthResponse;
import com.medical.system.dto.RegisterRequest;
import com.medical.system.dto.UserDto;
import com.medical.system.entity.Patient;
import com.medical.system.entity.Role;
import com.medical.system.entity.User;
import com.medical.system.repository.PatientRepository;
import com.medical.system.repository.UserRepository;
import com.medical.system.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuditService auditService;

    public AuthResponse login(AuthRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        if (!user.getIsActive()) {
            throw new RuntimeException("Account is disabled");
        }

        String accessToken = jwtService.generateAccessToken(user.getUsername(),
                Map.of("role", user.getRole().name(), "userId", user.getId()));
        String refreshToken = jwtService.generateRefreshToken(user.getUsername());

        user.setRefreshToken(refreshToken);
        userRepository.save(user);

        auditService.log(user, "LOGIN", "User", user.getId(), "User logged in");

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .user(toDto(user))
                .build();
    }

    public AuthResponse refresh(String refreshToken) {
        User user = userRepository.findByRefreshToken(refreshToken)
                .orElseThrow(() -> new RuntimeException("Invalid refresh token"));

        if (!jwtService.isTokenValid(refreshToken, user.getUsername())) {
            throw new RuntimeException("Refresh token expired");
        }

        String newAccessToken = jwtService.generateAccessToken(user.getUsername(),
                Map.of("role", user.getRole().name(), "userId", user.getId()));
        String newRefreshToken = jwtService.generateRefreshToken(user.getUsername());

        user.setRefreshToken(newRefreshToken);
        userRepository.save(user);

        return AuthResponse.builder()
                .accessToken(newAccessToken)
                .refreshToken(newRefreshToken)
                .user(toDto(user))
                .build();
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        Role role = request.getRole() != null ? request.getRole() : Role.PATIENT;

        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .email(request.getEmail())
                .role(role)
                .isActive(true)
                .build();
        user = userRepository.save(user);

        if (role == Role.PATIENT) {
            Patient patient = Patient.builder()
                    .fullName(request.getFullName())
                    .birthDate(request.getBirthDate() != null ? request.getBirthDate() : LocalDate.of(2000, 1, 1))
                    .policyNumber(request.getPolicyNumber() != null ? request.getPolicyNumber() : "POL-" + user.getId())
                    .phone(request.getPhone() != null ? request.getPhone() : "")
                    .email(request.getEmail())
                    .user(user)
                    .build();
            patientRepository.save(patient);
        }

        String accessToken = jwtService.generateAccessToken(user.getUsername(),
                Map.of("role", user.getRole().name(), "userId", user.getId()));
        String refreshToken = jwtService.generateRefreshToken(user.getUsername());

        user.setRefreshToken(refreshToken);
        userRepository.save(user);

        auditService.log(user, "REGISTER", "User", user.getId(), "New user registered: " + user.getUsername());

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .user(toDto(user))
                .build();
    }

    public void logout(User user) {
        user.setRefreshToken(null);
        userRepository.save(user);
        auditService.log(user, "LOGOUT", "User", user.getId(), "User logged out");
    }

    public UserDto toDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .username(user.getUsername())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .specialization(user.getSpecialization())
                .isActive(user.getIsActive())
                .build();
    }
}
