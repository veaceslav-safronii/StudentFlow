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
@Table(name = "secretaries")
public class Secretary {

    @Id
    @Column(name = "secretary_id")
    private Long secretaryId;

    @OneToOne
    @MapsId
    @JoinColumn(name = "secretary_id")
    private User user;

    @Column(name = "year", length = 10)
    private String year;

    @Column(name = "study_cycle", length = 50)
    private String studyCycle;

    @OneToMany(mappedBy = "secretary")
    private Set<SecretaryRequest> requests;

    @Override
    public String toString() {
        return "Secretary(id=" + secretaryId + ", year=" + year + ", studyCycle=" + studyCycle + ")";
    }
}