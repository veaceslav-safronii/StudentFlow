package com.studentflow.app.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studentflow.app.entities.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
}