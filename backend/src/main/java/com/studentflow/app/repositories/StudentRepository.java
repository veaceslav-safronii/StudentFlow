package com.studentflow.app.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.studentflow.app.entities.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByStudentId(Long studentId);
    
    @Modifying
    @Query(value = "INSERT INTO students (student_id) VALUES (:userId)", nativeQuery = true)
    void insertForUserId(@Param("userId") Long userId);
}