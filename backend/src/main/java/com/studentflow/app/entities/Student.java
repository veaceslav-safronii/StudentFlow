package com.studentflow.app.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;

import lombok.*;
import java.util.Set;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "students")
public class Student {

    @Id
    @Column(name = "student_id")
    private Long studentId;

    @OneToOne
    @MapsId
    @JoinColumn(name = "student_id")
    private User user;

    @Builder.Default
    @Column(name = "year")
    private Integer year = 1;

    @Column(name = "series", length = 10)
    private String series;

    @Column(name = "group_name", length = 10)
    private String groupName;

    @ManyToMany(mappedBy = "students")
    private Set<Course> courses;

    @OneToMany(mappedBy = "student")
    private Set<Grade> grades;

    @Override
    public String toString() {
        return "Student(id=" + studentId + ", year=" + year + ", series=" + series + ", groupName=" + groupName + ")";
    }
}