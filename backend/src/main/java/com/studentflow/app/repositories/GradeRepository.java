package com.studentflow.app.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studentflow.app.entities.Grade;
import com.studentflow.app.entities.GradeId;

public interface GradeRepository extends JpaRepository<Grade, GradeId> {
}