
package com.preptrack.backend.repository;

import com.preptrack.backend.entity.AptitudeTest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AptitudeTestRepository
        extends JpaRepository<AptitudeTest, Long> {

    List<AptitudeTest> findByUserEmail(String email);

    Optional<AptitudeTest> findByIdAndUserEmail(Long id, String email);
}
