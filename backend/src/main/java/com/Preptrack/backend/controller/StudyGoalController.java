
package com.preptrack.backend.controller;

import com.preptrack.backend.entity.StudyGoal;
import com.preptrack.backend.entity.User;
import com.preptrack.backend.repository.StudyGoalRepository;
import com.preptrack.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = "http://localhost:5173")
public class StudyGoalController {

    private final StudyGoalRepository repository;
    private final UserRepository userRepository;

    public StudyGoalController(
            StudyGoalRepository repository,
            UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<StudyGoal> getAllGoals(Authentication authentication) {
        return repository.findByUserEmail(authentication.getName());
    }

    @PostMapping
    public StudyGoal addGoal(
            @RequestBody StudyGoal goal,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        goal.setId(null);
        goal.setUser(user);

        return repository.save(goal);
    }

    @PutMapping("/{id}")
    public ResponseEntity<StudyGoal> updateGoal(
            @PathVariable Long id,
            @RequestBody StudyGoal updatedGoal,
            Authentication authentication) {

        return repository.findByIdAndUserEmail(id, authentication.getName())
                .map(goal -> {
                    goal.setGoalTitle(updatedGoal.getGoalTitle());
                    goal.setTargetDate(updatedGoal.getTargetDate());
                    goal.setCompleted(updatedGoal.isCompleted());

                    return ResponseEntity.ok(repository.save(goal));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGoal(
            @PathVariable Long id,
            Authentication authentication) {

        return repository.findByIdAndUserEmail(id, authentication.getName())
                .map(goal -> {
                    repository.delete(goal);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
