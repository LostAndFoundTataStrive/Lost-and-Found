package com.example.lostAndFound.Service;

import com.example.lostAndFound.Entity.Claims;
import com.example.lostAndFound.Repository.ClaimsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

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

    public Claims updatebyid(Integer id, Claims claims) {
        Claims claims1 =
                claimsRepository.findById(id).orElse(null);
        if (claims1 != null) {
            claims1.setNotification_status(claims.getNotification_status());
            claims1.setReviewed_at(claims.getReviewed_at());
            claims1.setVerification_details(claims.getVerification_details());
            claims1.setNotification_created_at(claims.getNotification_created_at());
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

