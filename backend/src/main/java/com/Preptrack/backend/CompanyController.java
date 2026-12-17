
package com.preptrack.backend.controller;

import com.preptrack.backend.entity.Company;
import com.preptrack.backend.entity.User;
import com.preptrack.backend.repository.CompanyRepository;
import com.preptrack.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "http://localhost:5173")
public class CompanyController {

    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    public CompanyController(
            CompanyRepository companyRepository,
            UserRepository userRepository) {
        this.companyRepository = companyRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<Company> getAllCompanies(Authentication authentication) {
        return companyRepository.findByUserEmail(authentication.getName());
    }

    @PostMapping
    public Company addCompany(
            @RequestBody Company company,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        company.setId(null);
        company.setUser(user);

        return companyRepository.save(company);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Company> updateCompany(
            @PathVariable Long id,
            @RequestBody Company updatedCompany,
            Authentication authentication) {

        return companyRepository.findByIdAndUserEmail(
                id, authentication.getName())
                .map(company -> {
                    company.setCompanyName(updatedCompany.getCompanyName());
                    company.setRole(updatedCompany.getRole());
                    company.setApplicationStatus(
                            updatedCompany.getApplicationStatus());
                    company.setEligibilityCriteria(
                            updatedCompany.getEligibilityCriteria());

                    return ResponseEntity.ok(companyRepository.save(company));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCompany(
            @PathVariable Long id,
            Authentication authentication) {

        return companyRepository.findByIdAndUserEmail(
                id, authentication.getName())
                .map(company -> {
                    companyRepository.delete(company);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
