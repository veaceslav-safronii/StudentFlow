package com.studentflow.app.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studentflow.app.entities.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {
}