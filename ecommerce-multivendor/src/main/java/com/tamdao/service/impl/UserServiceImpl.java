package com.tamdao.service.impl;

import com.tamdao.config.JwtProvider;
import com.tamdao.entity.User;
import com.tamdao.exception.UserException;
import com.tamdao.repository.UserRepository;
import com.tamdao.service.UserService;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final JwtProvider jwtProvider;

    @Override
    public User findUserByJwtToken(String jwt) throws Exception {
        String email = jwtProvider.getEmailFromJwtToken(jwt);

        return this.findUserByEmail(email);
    }

    @Override
    public User findUserByEmail(String email) throws UserException {
        User user = userRepository.findByEmail(email);
        if (user == null) {
            throw new UserException(AppConstants.ERROR_USER_OR_SELLER_NOT_FOUND + email);
        }
        return user;
    }
}
