package com.tamdao.service;

import com.tamdao.domain.USER_ROLE;
import com.tamdao.dto.response.AuthResponse;
import com.tamdao.dto.resquest.LoginRequest;
import com.tamdao.dto.resquest.SignupRequest;

public interface AuthService {
    void sentLoginOtp(String email, USER_ROLE role) throws Exception;
    String createUser(SignupRequest request) throws Exception;
    AuthResponse signing(LoginRequest request) throws Exception;
}
