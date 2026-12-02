package com.example.lostAndFound.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.lostAndFound.Entity.Claims;
import com.example.lostAndFound.Repository.ClaimsRepository;

@Service
public class ClaimsService {
    @Autowired
    ClaimsRepository claimsRepository;

    public Claims insert(Claims claims) {
        return claimsRepository.save(claims);
    }

    public List<Claims> insertMany(List<Claims> claims) {
        return claimsRepository.saveAll(claims);
    }

    public List<Claims> fetch() {
        return claimsRepository.findAll();
    }              

    public Claims fetchbyid(Integer id) {
        return claimsRepository.findById(id).orElse(null);
    }

    public Claims update(Integer id, Claims claims) {
        Claims claims1 = claimsRepository.findById(id).orElse(null);
        if (claims1 != null) {
            claims1.setClaims_status(claims.getClaims_status());
            claims1.setReviewed_at(claims.getReviewed_at());
            claims1.setVerification_details(claims.getVerification_details());
            claims1.setClaims_created_at(claims.getClaims_created_at());
            claims1.setReviewed_by(claims.getReviewed_by());
            return claimsRepository.save(claims1);
        }
        return null;
    }
    public String delete(Integer id) {
        if(claimsRepository.existsById(id)){
            claimsRepository.deleteById(id);
            return "Data deleted successfully";
        }
        return null;

    }
}

