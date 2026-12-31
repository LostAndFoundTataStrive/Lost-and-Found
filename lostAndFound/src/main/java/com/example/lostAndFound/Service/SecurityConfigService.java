
package com.example.lostAndFound.Service;

import com.example.lostAndFound.Data;
import com.example.lostAndFound.Entity.SecurityConfig;
import com.example.lostAndFound.Repository.SecurityConfigRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class SecurityConfigService implements UserDetailsService {

    @Autowired
    SecurityConfigRepository securityConfigRepository;

    private BCryptPasswordEncoder bCryptPasswordEncoder =
            new BCryptPasswordEncoder(8);

    public SecurityConfig insert(SecurityConfig securityConfig) {
        securityConfig.setPassword(
                bCryptPasswordEncoder.encode(securityConfig.getPassword())
        );

        return securityConfigRepository.save(securityConfig);
    }

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        SecurityConfig securityConfig =
                securityConfigRepository.findByUsername(username);

        if (securityConfig == null) {
            throw new UsernameNotFoundException("User not found: " + username);
        }

        return new Data(securityConfig);
    }
}
