
package com.preptrack.backend.controller;

import com.preptrack.backend.entity.AptitudeTest;
import com.preptrack.backend.entity.User;
import com.preptrack.backend.repository.AptitudeTestRepository;
import com.preptrack.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/aptitude")
@CrossOrigin(origins = "http://localhost:5173")
public class AptitudeTestController {

    private final AptitudeTestRepository repository;
    private final UserRepository userRepository;

    public AptitudeTestController(
            AptitudeTestRepository repository,
            UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<AptitudeTest> getAllTests(Authentication authentication) {
        return repository.findByUserEmail(authentication.getName());
    }

    @PostMapping
    public AptitudeTest addTest(
            @RequestBody AptitudeTest test,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        test.setId(null);
        test.setUser(user);

        return repository.save(test);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTest(
            @PathVariable Long id,
            Authentication authentication) {

        return repository.findByIdAndUserEmail(id, authentication.getName())
                .map(test -> {
                    repository.delete(test);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<AptitudeTest> updateTest(
            @PathVariable Long id,
            @RequestBody AptitudeTest updatedTest,
            Authentication authentication) {

        return repository.findByIdAndUserEmail(id, authentication.getName())
                .map(test -> {
                    test.setTestName(updatedTest.getTestName());
                    test.setScore(updatedTest.getScore());
                    test.setTestDate(updatedTest.getTestDate());

                    return ResponseEntity.ok(repository.save(test));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
