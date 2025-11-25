package com.studentflow.app.controllers;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;

import com.studentflow.app.dtos.ChangePasswordRequest;
import com.studentflow.app.dtos.RegisterUserRequest;
import com.studentflow.app.dtos.UpdateUserRequest;
import com.studentflow.app.dtos.UserDto;
import com.studentflow.app.entities.User;
import com.studentflow.app.mappers.UserMapper;

import lombok.AllArgsConstructor;

import com.studentflow.app.repositories.UserRepository;
import com.studentflow.app.services.JwtService;
import com.studentflow.app.services.UserRegistrationService;

import jakarta.servlet.http.HttpServletResponse;

@RestController
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true") // allow frontend's origin
@RequestMapping("/api")
@AllArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private UserRegistrationService userRegistrationService;

    // Get all users data - GET Request
    @GetMapping
    public Iterable<UserDto> getallUsers(
    ) {
        return userRepository.findAll()
            .stream()
            .map(user -> userMapper.toDto(user))
            .toList();
    }

    // Get user data - GET Request
    @GetMapping("/{id}")
    public ResponseEntity<UserDto> getUser(@PathVariable Long id) {
        var user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(userMapper.toDto(user));
    }

    // Register User - POST Request
    @PostMapping("/register")
    public ResponseEntity<Map<String,String>> registerUser(
            @RequestBody RegisterUserRequest request) {

         User inputUser = userMapper.toEntity(request);

        // Basic validation
        if (inputUser.getPassword() == null || inputUser.getEmail() == null) {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                            .body(Map.of("message", "Email and password are required."));
        }

        // Check if user exists
        if (userRegistrationService.userExists(inputUser.getEmail())) {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                            .body(Map.of("message", "User already exists!"));
        }

        // Determine and set role
        User.Role role = userRegistrationService.determineRoleFromEmail(inputUser.getEmail());
        inputUser.setRole(role);

        try {
            User savedUser = userRegistrationService.registerUser(inputUser);
            System.out.println("Registered new user: " + savedUser);
            
            return ResponseEntity.status(HttpStatus.ACCEPTED)
                            .body(Map.of("message", "User registered successfully!"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                            .body(Map.of("message", "Registration failed: " + e.getMessage()));
        }
    }

    // Login User - POST Request
    @PostMapping("/login")
    public ResponseEntity<Map<String,String>> loginUser(
            @RequestBody RegisterUserRequest request, HttpServletResponse response) {

        User inputUser = userMapper.toEntity(request);

        // check if password or email is null
        if (inputUser.getPassword() == null || inputUser.getEmail() == null) {
            return new ResponseEntity<>(HttpStatus.NOT_ACCEPTABLE);
        }

        // check if an account with the same email exists in the database
        var user = userRepository.findByEmail(inputUser.getEmail());

        if (!user.isPresent()) {
            return ResponseEntity
                .status(HttpStatus.NOT_ACCEPTABLE)
                .body(Map.of("message", "The email is not associated with any account."));
        }

        // check the password
        if (!inputUser.getPassword().equals(user.get().getPassword())) {
            return ResponseEntity
                .status(HttpStatus.NOT_ACCEPTABLE)
                .body(Map.of("message", "The password is incorrect."));
        }

        String jwt = jwtService.generateToken(user.get().getEmail());

        // Set cookie
        ResponseCookie cookie = ResponseCookie.from("auth_token", jwt)
            .httpOnly(true)
            .secure(false)
            .path("/")
            .maxAge(7200) // 2 hours
            .sameSite("Lax")
            .build();


        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        // send success message
        System.out.println("Logged in user: " + user.toString());

        return ResponseEntity
            .status(HttpStatus.ACCEPTED)
            .body(Map.of("message", "Logged in Successfully!"));
    }

    // Logout User - POST Request
    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logoutUser(HttpServletResponse response) {
        // Expire the auth_token cookie
        ResponseCookie cookie = ResponseCookie.from("auth_token", "")
            .httpOnly(true)
            .secure(false)
            .path("/")
            .maxAge(0) // Deletes the cookie
            .sameSite("Lax")
            .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        System.out.println("User logged out successfully.");

        return ResponseEntity
            .ok(Map.of("message", "Logged out successfully."));
    }

    // Get current user data based on JWT token - GET Request
    @GetMapping("/user")
    public ResponseEntity<UserDto> getCurrentUser(HttpServletRequest request) {
        String token = null;
        System.out.println("Fetching current user data...");
        // Extract token from cookie
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if ("auth_token".equals(cookie.getName())) {
                    token = cookie.getValue();
                    break;
                }
            }
        }

        System.out.println("Token: " + token);
        if (token == null || !jwtService.validateToken(token)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        System.out.println("Token is valid, extracting user data...");
        // Extract email from token
        String email = jwtService.extractEmail(token);
        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        System.out.println("Email extracted from token: " + email);
        // Find user by email
        var user = userRepository.findByEmail(email);
        if (!user.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        System.out.println("User found: " + user.get());
        return ResponseEntity.ok(userMapper.toDto(user.get()));
    }

    // Update User data - POST Request
    @PutMapping("/{id}")
    public ResponseEntity<UserDto> updateUser(
            @PathVariable(name = "id") Long id,
            @RequestBody UpdateUserRequest request) {
        var user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        // update user email
        userMapper.update(request, user);
        userRepository.save(user);

        System.out.println("User with id=" + id + " has updated the account email.");

        return ResponseEntity.ok(userMapper.toDto(user));
    }

    // Delete User - DELETE Request
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable(name = "id") Long id) {
        var user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        // delete user account from database
        userRepository.delete(user);

        System.out.println("User with id=" + id + " has been deleted from database.");

        return ResponseEntity.noContent().build();
    }

    // Change User Password - POST Request
    @PostMapping("/{id}/change-password")
    public ResponseEntity<Void> changePassword(
            @PathVariable Long id,
            @RequestBody ChangePasswordRequest request) {

        var user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        if (!user.getPassword().equals(request.getOldPassword())) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }

        // update user password in database
        user.setPassword(request.getNewPassword());
        userRepository.save(user);

        System.out.println("User with id=" + id + " has updated the account password.");

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/check-auth")
    public ResponseEntity<?> checkAuth(HttpServletRequest request) {
        String token = null;

        // Extract cookie
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if ("auth_token".equals(cookie.getName())) {
                    token = cookie.getValue();
                    break;
                }
            }
        }

        if (token == null || !jwtService.validateToken(token)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Unauthorized"));
        }

        return ResponseEntity.ok().body(Map.of("message", "Authorized"));
    }

}
