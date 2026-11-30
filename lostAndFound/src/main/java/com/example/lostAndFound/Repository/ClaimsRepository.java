package com.example.lostAndFound.Repository;

import com.example.lostAndFound.Entity.Claims;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ClaimsRepository extends JpaRepository<Claims, Integer> {

}
