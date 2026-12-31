
package com.example.lostAndFound.Controller;

import com.example.lostAndFound.Entity.SecurityConfig;
import com.example.lostAndFound.Service.SecurityConfigService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/security")
@CrossOrigin(origins = "http://localhost:5173")
public class SecurityConfigController {

    @Autowired
    SecurityConfigService securityConfigService;

    @PostMapping("/insert")
    public SecurityConfig insert(@RequestBody SecurityConfig securityConfig) {
        return securityConfigService.insert(securityConfig);
    }
}
