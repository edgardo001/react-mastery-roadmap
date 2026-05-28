package com.example.auth.service;

import com.example.auth.config.JwtConfig;
import com.example.auth.model.*;
import com.example.auth.repository.UserRepository;
import com.example.auth.security.JwtTokenProvider;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final JwtConfig jwtConfig;

    @PostConstruct
    public void initDemoUsers() {
        if (!userRepository.existsByEmail("admin@test.com")) {
            userRepository.save(User.builder()
                .email("admin@test.com")
                .password(passwordEncoder.encode("admin123"))
                .name("Admin User")
                .role("ADMIN")
                .build());
        }
        if (!userRepository.existsByEmail("user@test.com")) {
            userRepository.save(User.builder()
                .email("user@test.com")
                .password(passwordEncoder.encode("user123"))
                .name("Regular User")
                .role("USER")
                .build());
        }
    }

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        List<String> roles = List.of(user.getRole());
        String accessToken = jwtTokenProvider.generateAccessToken(user.getEmail(), roles);
        String refreshToken = jwtTokenProvider.generateRefreshToken(user.getEmail());

        return LoginResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .email(user.getEmail())
            .name(user.getName())
            .role(user.getRole())
            .build();
    }

    public String refreshAccessToken(RefreshTokenRequest request) {
        String refreshToken = request.getRefreshToken();

        if (!jwtTokenProvider.validateToken(refreshToken)) {
            throw new BadCredentialsException("Invalid or expired refresh token");
        }

        String username = jwtTokenProvider.getUsername(refreshToken);
        User user = userRepository.findByEmail(username)
            .orElseThrow(() -> new BadCredentialsException("User not found"));

        List<String> roles = List.of(user.getRole());
        return jwtTokenProvider.generateAccessToken(username, roles);
    }
}
