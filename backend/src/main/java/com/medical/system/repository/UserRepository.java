package com.medical.system.repository;

import com.medical.system.entity.Role;
import com.medical.system.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByRefreshToken(String refreshToken);
    List<User> findByRoleIn(List<Role> roles);
    long countByRoleIn(List<Role> roles);
}
