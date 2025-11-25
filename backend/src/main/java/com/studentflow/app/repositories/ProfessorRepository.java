package com.studentflow.app.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.studentflow.app.entities.Professor;

public interface ProfessorRepository extends JpaRepository<Professor, Long> {
    Optional<Professor> findByProfessorId(Long professorId);
    
    @Modifying
    @Query(value = "INSERT INTO professors (professor_id) VALUES (:userId)", nativeQuery = true)
    void insertForUserId(@Param("userId") Long userId);
}