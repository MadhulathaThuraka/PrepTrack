
package com.preptrack.backend.controller;

import com.preptrack.backend.entity.User;
import com.preptrack.backend.service.AuthService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {

        try {
            User savedUser = authService.registerUser(user);

            return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of(
                    "message", "Signup successful!",
                    "id", savedUser.getId(),
                    "name", savedUser.getName(),
                    "email", savedUser.getEmail()
                ));

        } catch (RuntimeException e) {

            return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> data) {

        try {
            User user = authService.loginUser(
                data.get("email"),
                data.get("password")
            );

            String token = authService.generateToken(user);

            return ResponseEntity.ok(
                Map.of(
                    "message", "Login successful!",
                    "id", user.getId(),
                    "name", user.getName(),
                    "email", user.getEmail(),
                    "token", token
                )
            );

        } catch (RuntimeException e) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", e.getMessage()));
        }
    }
}
