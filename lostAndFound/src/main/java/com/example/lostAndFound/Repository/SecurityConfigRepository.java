
package com.example.lostAndFound.Repository;

import com.example.lostAndFound.Entity.SecurityConfig;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SecurityConfigRepository extends JpaRepository<SecurityConfig, Integer> {

    SecurityConfig findByUsername(String username);
}
