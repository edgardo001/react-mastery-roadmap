package com.example.auth;

import com.example.auth.config.JwtConfig;
import com.example.auth.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class JwtTokenProviderTest {

    private JwtTokenProvider jwtTokenProvider;

    @BeforeEach
    void setUp() {
        JwtConfig jwtConfig = new JwtConfig();
        ReflectionTestUtils.setField(jwtConfig, "secret", "dGhpcy1pcy1hLXNlY3VyZS10ZXN0LXNlY3JldC1rZXktZm9yLWp3dC1obWFj");
        ReflectionTestUtils.setField(jwtConfig, "accessTokenExpiration", 900000L);
        ReflectionTestUtils.setField(jwtConfig, "refreshTokenExpiration", 604800000L);
        jwtTokenProvider = new JwtTokenProvider(jwtConfig);
    }

    @Test
    void generateAccessToken_ShouldCreateValidToken() {
        String token = jwtTokenProvider.generateAccessToken("test@test.com", List.of("USER"));
        assertNotNull(token);
        assertTrue(jwtTokenProvider.validateToken(token));
    }

    @Test
    void validateToken_WithInvalidToken_ShouldReturnFalse() {
        assertFalse(jwtTokenProvider.validateToken("invalid-token"));
    }

    @Test
    void getUsername_ShouldReturnCorrectEmail() {
        String token = jwtTokenProvider.generateAccessToken("test@test.com", List.of("USER"));
        String username = jwtTokenProvider.getUsername(token);
        assertEquals("test@test.com", username);
    }

    @Test
    void getRoles_ShouldReturnCorrectRoles() {
        String token = jwtTokenProvider.generateAccessToken("test@test.com", List.of("ADMIN", "USER"));
        List<String> roles = jwtTokenProvider.getRoles(token);
        assertTrue(roles.contains("ADMIN"));
        assertTrue(roles.contains("USER"));
    }

    @Test
    void generateRefreshToken_ShouldCreateValidToken() {
        String refreshToken = jwtTokenProvider.generateRefreshToken("test@test.com");
        assertNotNull(refreshToken);
        assertTrue(jwtTokenProvider.validateToken(refreshToken));
    }
}
