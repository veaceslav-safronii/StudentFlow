package com.studentflow.app.entities;

import jakarta.persistence.*;
import lombok.*;
import java.util.Set;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "professors")
public class Professor {

    @Id
    @Column(name = "professor_id")
    private Long professorId;

    @OneToOne
    @MapsId
    @JoinColumn(name = "professor_id")
    private User user;

    @Column(name = "studies", columnDefinition = "text")
    private String studies;

    @ManyToMany(mappedBy = "professors")
    private Set<Course> courses;

    @OneToMany(mappedBy = "professor")
    private Set<Grade> grades;

    @Override
    public String toString() {
        return "Professor(id=" + professorId + ", studies=" + studies + ")";
    }
}