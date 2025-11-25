package com.studentflow.app.services;

import com.studentflow.app.entities.User;
import com.studentflow.app.repositories.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.function.Consumer;

@Service
public class UserRegistrationService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final ProfessorRepository professorRepository;
    private final AssistantRepository assistantRepository;
    private final SecretaryRepository secretaryRepository;

    private final Map<User.Role, Consumer<Long>> roleHandlers;

    public UserRegistrationService(UserRepository userRepository,
                                 StudentRepository studentRepository,
                                 ProfessorRepository professorRepository,
                                 SecretaryRepository secretaryRepository,
                                 AssistantRepository assistantRepository) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.professorRepository = professorRepository;
        this.assistantRepository = assistantRepository;
        this.secretaryRepository = secretaryRepository;

        this.roleHandlers = Map.of(
            User.Role.STUDENT, this::createStudentRecord,
            User.Role.PROFESSOR, this::createProfessorRecord,
            User.Role.SECRETARY, this::createSecretaryRecord
        );
    }

    public String extractUsernameFromEmail(String email) {
        try {
            // Split by @ to get the local part
            String localPart = email.split("@")[0];
            
            // Split by . to get username (first part before the first dot)
            String[] parts = localPart.split("\\.");
            
            if (parts.length >= 1) {
                // Make the first letter uppercase and the rest lowercase for part one
                parts[0] = parts[0].substring(0, 1).toUpperCase() + parts[0].substring(1).toLowerCase();
                System.out.println("Extracted username: " + parts[0]);
                return parts[0]; // Return the username part
            }
            
            return localPart; // Fallback to full local part if no dot found
        } catch (Exception e) {
            // Fallback: return the part before @ if parsing fails
            return email.split("@")[0];
        }
    }

    public User.Role determineRoleFromEmail(String email) {
        String lowerEmail = email.toLowerCase();
        
        if (lowerEmail.contains("_stud")) return User.Role.STUDENT;
        if (lowerEmail.contains("_prof")) return User.Role.PROFESSOR;
        if (lowerEmail.contains("_assist")) return User.Role.ASSISTANT;
        if (lowerEmail.contains("_sec")) return User.Role.SECRETARY;
        
        return User.Role.ADMIN; // Default fallback - no additional table needed
    }

    @Transactional
    public User registerUser(User user) {
        // Extract and set username from email
        String username = extractUsernameFromEmail(user.getEmail());
        user.setUsername(username);
        
        // Save user in main table
        User savedUser = userRepository.save(user);
        
        // Create role-specific record if handler exists
        Consumer<Long> handler = roleHandlers.get(savedUser.getRole());
        if (handler != null) {
            handler.accept(savedUser.getId());
        }
        
        return savedUser;
    }

    public boolean userExists(String email) {
        return userRepository.findByEmail(email).isPresent();
    }

    @Transactional
    private void createStudentRecord(Long userId) {
        try {
            studentRepository.insertForUserId(userId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create student record for user: " + userId, e);
        }
    }

    @Transactional
    private void createProfessorRecord(Long userId) {
        try {
            professorRepository.insertForUserId(userId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create professor record for user: " + userId, e);
        }
    }

    @Transactional
    private void createSecretaryRecord(Long userId) {
        try {
            secretaryRepository.insertForUserId(userId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create secretary record for user: " + userId, e);
        }
    }

    @Transactional
    private void createAssistantRecord(Long userId) {
        try {
            assistantRepository.insertForUserId(userId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create assistant record for user: " + userId, e);
        }
    }
}