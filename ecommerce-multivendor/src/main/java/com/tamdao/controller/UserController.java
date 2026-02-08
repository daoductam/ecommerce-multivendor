package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.domain.USER_ROLE;
import com.tamdao.dto.response.AuthResponse;
import com.tamdao.dto.resquest.SignupRequest;
import com.tamdao.entity.User;
import com.tamdao.repository.UserRepository;
import com.tamdao.service.AuthService;
import com.tamdao.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/api/users/profile")
    public ResponseEntity<ApiResponse<User>> userProfileHandler(
            @RequestHeader("Authorization")String jwt) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, user));
    }
}
