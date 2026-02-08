package com.tamdao.controller;

import com.tamdao.domain.USER_ROLE;
import com.tamdao.response.ApiResponse;
import com.tamdao.dto.response.AuthResponse;
import com.tamdao.dto.resquest.LoginOtpRequest;
import com.tamdao.dto.resquest.LoginRequest;
import com.tamdao.dto.resquest.SignupRequest;
import com.tamdao.service.AuthService;
import com.tamdao.utils.AppConstants;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<AuthResponse>> createUserHandler(@RequestBody @Valid SignupRequest request) throws Exception {

        String jwt = authService.createUser(request);
        AuthResponse response = AuthResponse.builder()
                .jwt(jwt)
                .message(AppConstants.MSG_REGISTER_SUCCESS)
                .role(USER_ROLE.ROLE_CUSTOMER)
                .build();
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_REGISTER_SUCCESS, response));
    }

    @PostMapping("/sent/login-signup-otp")
    public ResponseEntity<ApiResponse<String>> sendOtpHandler(
            @RequestBody @Valid LoginOtpRequest request) throws Exception {

        authService.sentLoginOtp(request.getEmail(), request.getRole());
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_OTP_SENT));
    }

    @PostMapping("/signing")
    public ResponseEntity<ApiResponse<AuthResponse>> loginHandler(@RequestBody @Valid LoginRequest request) throws Exception {

        AuthResponse authResponse = authService.signing(request);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_LOGIN_SUCCESS, authResponse));
    }
}
