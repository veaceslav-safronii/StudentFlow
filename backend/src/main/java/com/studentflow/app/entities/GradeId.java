package com.studentflow.app.entities;

import lombok.*;
import java.io.Serializable;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode
public class GradeId implements Serializable {
    private Long student;
    private Long course;
    private Long professor;
}