package com.example.lostAndFound.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.lostAndFound.Entity.Claims;

@Repository
public interface ClaimsRepository extends JpaRepository<Claims, Integer> {

}
