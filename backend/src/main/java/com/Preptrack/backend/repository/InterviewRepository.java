
package com.preptrack.backend.repository;

import com.preptrack.backend.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByUserEmail(String email);

    Optional<Interview> findByIdAndUserEmail(Long id, String email);
}
