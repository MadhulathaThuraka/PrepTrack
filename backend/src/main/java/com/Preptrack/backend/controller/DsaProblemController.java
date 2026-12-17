
package com.preptrack.backend.controller;

import com.preptrack.backend.entity.DsaProblem;
import com.preptrack.backend.entity.User;
import com.preptrack.backend.repository.DsaProblemRepository;
import com.preptrack.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dsa")
@CrossOrigin(origins = "http://localhost:5173")
public class DsaProblemController {

    private final DsaProblemRepository repository;
    private final UserRepository userRepository;

    public DsaProblemController(
            DsaProblemRepository repository,
            UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    // Get only logged-in user's DSA problems
    @GetMapping
    public List<DsaProblem> getAllProblems(Authentication authentication) {
        return repository.findByUserEmail(authentication.getName());
    }

    // Add DSA problem for logged-in user
    @PostMapping
    public DsaProblem addProblem(
            @RequestBody DsaProblem problem,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        problem.setId(null);
        problem.setUser(user);

        return repository.save(problem);
    }

    // Delete only logged-in user's DSA problem
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProblem(
            @PathVariable Long id,
            Authentication authentication) {

        return repository.findByIdAndUserEmail(id, authentication.getName())
                .map(problem -> {
                    repository.delete(problem);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Update only logged-in user's DSA problem
    @PutMapping("/{id}")
    public ResponseEntity<DsaProblem> updateProblem(
            @PathVariable Long id,
            @RequestBody DsaProblem updatedProblem,
            Authentication authentication) {

        return repository.findByIdAndUserEmail(id, authentication.getName())
                .map(problem -> {
                    problem.setTitle(updatedProblem.getTitle());
                    problem.setTopic(updatedProblem.getTopic());
                    problem.setDifficulty(updatedProblem.getDifficulty());
                    problem.setSolved(updatedProblem.isSolved());

                    DsaProblem savedProblem = repository.save(problem);

                    return ResponseEntity.ok(savedProblem);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
