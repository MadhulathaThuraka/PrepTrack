
package com.preptrack.backend.repository;

import com.preptrack.backend.entity.StudyGoal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudyGoalRepository extends JpaRepository<StudyGoal, Long> {

    List<StudyGoal> findByUserEmail(String email);

    Optional<StudyGoal> findByIdAndUserEmail(Long id, String email);
}
