package com.example.lostAndFound.Controller;

import com.example.lostAndFound.Entity.Claims;
import com.example.lostAndFound.Entity.Organization;
import com.example.lostAndFound.Service.ClaimsService;
import com.example.lostAndFound.Service.OrganizationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/Claims")
public class ClaimsController {
    @Autowired
    ClaimsService claimsService;
    @PostMapping("/insert")
    public Claims insert(@RequestBody Claims claims){
        return claimsService.insert(claims);
    }
    @PostMapping("/insertMany")
    public List<Claims> insertMany(@RequestBody List<Claims> claims)
    {
        return claimsService.insertMany(claims);
    }
    @GetMapping("/fetch")
    public List<Claims> fetch()
    {
        return claimsService.fetch();
        }
    @GetMapping("/fetch/{id}")
    public Claims fetchbyid(@PathVariable Integer id) {
        return claimsService.fetchbyid(id);
    }
    @PutMapping("/update/{id}")
    public Claims updatebyid(@PathVariable Integer id,@RequestBody Claims claims) {
        return claimsService.updatebyid(id,claims);
    }
    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable Integer id)
    {
        return claimsService.delete(id);
    }
}
