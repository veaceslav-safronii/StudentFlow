package com.studentflow.app.entities;

import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "grades")
@IdClass(GradeId.class)
public class Grade {

    @Id
    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    @Id
    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;

    @Id
    @ManyToOne
    @JoinColumn(name = "professor_id")
    private Professor professor;

    @Column(name = "grade")
    private Double grade;

    @Override
    public String toString() {
        return "Grade(student=" + student.getStudentId() + 
               ", course=" + course.getCourseId() + 
               ", professor=" + professor.getProfessorId() + 
               ", grade=" + grade + ")";
    }
}