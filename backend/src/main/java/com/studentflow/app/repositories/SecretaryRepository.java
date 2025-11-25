package com.studentflow.app.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.studentflow.app.entities.Secretary;

public interface SecretaryRepository extends JpaRepository<Secretary, Long> {
    Optional<Secretary> findBySecretaryId(Long secretaryId);
    
    @Modifying
    @Query(value = "INSERT INTO secretaries (secretary_id) VALUES (:userId)", nativeQuery = true)
    void insertForUserId(@Param("userId") Long userId);
}