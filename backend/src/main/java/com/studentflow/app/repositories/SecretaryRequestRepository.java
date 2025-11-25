package com.studentflow.app.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studentflow.app.entities.SecretaryRequest;

public interface SecretaryRequestRepository extends JpaRepository<SecretaryRequest, Long> {
}