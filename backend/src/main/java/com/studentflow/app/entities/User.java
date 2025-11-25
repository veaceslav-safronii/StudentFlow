package com.studentflow.app.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;
import jakarta.persistence.Id;

import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "users")
public class User {

    public enum Role {
        ADMIN, PROFESSOR, ASSISTANT, SECRETARY, STUDENT
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column (name = "id")
    private Long id;

    @Column(name = "email", unique = true, nullable = false, length = 128)
    private String email;    

    @Column (name = "password")
    private String password;

    @Column (name = "role")
    private Role role;

    @Column (name = "username", length = 50)
    private String username;

    @Override
    public String toString() {
        return "(" +
        "id = " + id + ", " +
        "email = " + email + ", " +
        "username = " + username + ", " +
        "role = " + role
        + ")";
    }
}
