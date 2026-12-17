
package com.preptrack.backend.controller;

import com.preptrack.backend.entity.Interview;
import com.preptrack.backend.entity.User;
import com.preptrack.backend.repository.InterviewRepository;
import com.preptrack.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/interviews")
public class InterviewController {

    private final InterviewRepository interviewRepository;
    private final UserRepository userRepository;

    public InterviewController(
            InterviewRepository interviewRepository,
            UserRepository userRepository) {
        this.interviewRepository = interviewRepository;
        this.userRepository = userRepository;
    }

    // GET USER'S OWN INTERVIEWS
    @GetMapping
    public List<Interview> getAllInterviews(Authentication authentication) {
        return interviewRepository.findByUserEmail(authentication.getName());
    }

    // ADD INTERVIEW
    @PostMapping
    public Interview addInterview(
            @RequestBody Interview interview,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        interview.setId(null);
        interview.setUser(user);

        return interviewRepository.save(interview);
    }

    // UPDATE USER'S OWN INTERVIEW
    @PutMapping("/{id}")
    public ResponseEntity<Interview> updateInterview(
            @PathVariable Long id,
            @RequestBody Interview updatedInterview,
            Authentication authentication) {

        return interviewRepository.findByIdAndUserEmail(
                id, authentication.getName())
                .map(interview -> {
                    interview.setCompanyName(updatedInterview.getCompanyName());
                    interview.setRoundName(updatedInterview.getRoundName());
                    interview.setInterviewDate(updatedInterview.getInterviewDate());
                    interview.setQuestionsAsked(updatedInterview.getQuestionsAsked());
                    interview.setResult(updatedInterview.getResult());

                    return ResponseEntity.ok(
                            interviewRepository.save(interview));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE USER'S OWN INTERVIEW
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInterview(
            @PathVariable Long id,
            Authentication authentication) {

        return interviewRepository.findByIdAndUserEmail(
                id, authentication.getName())
                .map(interview -> {
                    interviewRepository.delete(interview);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
