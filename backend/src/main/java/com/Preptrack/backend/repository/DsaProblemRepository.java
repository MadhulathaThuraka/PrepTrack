
package com.preptrack.backend.repository;

import com.preptrack.backend.entity.DsaProblem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DsaProblemRepository extends JpaRepository<DsaProblem, Long> {

    List<DsaProblem> findByUserEmail(String email);

    Optional<DsaProblem> findByIdAndUserEmail(Long id, String email);

}

