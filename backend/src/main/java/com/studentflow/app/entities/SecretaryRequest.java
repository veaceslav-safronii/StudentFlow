package com.studentflow.app.entities;

import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "secretary_requests")
public class SecretaryRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "request_id")
    private Long requestId;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private User student;

    @ManyToOne
    @JoinColumn(name = "secretary_id")
    private Secretary secretary;

    @Column(name = "subject", columnDefinition = "text")
    private String subject;

    @Column(name = "description", columnDefinition = "text")
    private String description;

    @Override
    public String toString() {
        return "SecretaryRequest(id=" + requestId + ", subject=" + subject + ")";
    }
}