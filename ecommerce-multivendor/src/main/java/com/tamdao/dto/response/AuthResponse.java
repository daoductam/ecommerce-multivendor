package com.tamdao.dto.response;

import com.tamdao.domain.USER_ROLE;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private String jwt;
    private String message;
    private USER_ROLE role;
}
