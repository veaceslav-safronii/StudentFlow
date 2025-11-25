package com.studentflow.app.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.studentflow.app.entities.Assistant;

public interface AssistantRepository extends JpaRepository<Assistant, Long> {
    Optional<Assistant> findByUserId(Long userId);
    
    @Modifying
    @Query(value = "INSERT INTO assistants (user_id) VALUES (:userId)", nativeQuery = true)
    void insertForUserId(@Param("userId") Long userId);
}