

package com.preptrack.backend.repository;

import com.preptrack.backend.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CompanyRepository extends JpaRepository<Company, Long> {

    List<Company> findByUserEmail(String email);

    Optional<Company> findByIdAndUserEmail(Long id, String email);
}
