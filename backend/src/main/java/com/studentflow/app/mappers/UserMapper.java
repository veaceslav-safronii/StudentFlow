package com.studentflow.app.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

import com.studentflow.app.dtos.RegisterUserRequest;
import com.studentflow.app.dtos.UpdateUserRequest;
import com.studentflow.app.dtos.UserDto;
import com.studentflow.app.entities.User;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserDto toDto(User user);

    @org.mapstruct.Mapping(target = "id", ignore = true)
    @org.mapstruct.Mapping(target = "role", ignore = true)
    @org.mapstruct.Mapping(target = "username", ignore = true)
    User toEntity(RegisterUserRequest request);
    
    @org.mapstruct.Mapping(target = "id", ignore = true)
    @org.mapstruct.Mapping(target = "password", ignore = true)
    @org.mapstruct.Mapping(target = "role", ignore = true)
    @org.mapstruct.Mapping(target = "username", ignore = true)
    void update(UpdateUserRequest request, @MappingTarget User user);
}
