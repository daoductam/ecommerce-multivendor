package com.tamdao.service.impl;

import com.tamdao.config.JwtProvider;
import com.tamdao.domain.USER_ROLE;
import com.tamdao.dto.response.AuthResponse;
import com.tamdao.dto.resquest.LoginRequest;
import com.tamdao.dto.resquest.SignupRequest;
import com.tamdao.entity.Cart;
import com.tamdao.entity.Seller;
import com.tamdao.entity.User;
import com.tamdao.entity.VerificationCode;
import com.tamdao.repository.CartRepository;
import com.tamdao.repository.SellerRepository;
import com.tamdao.exception.SellerException;
import com.tamdao.exception.UserException;
import com.tamdao.repository.VerificationCodeRepository;
import com.tamdao.service.AuthService;
import com.tamdao.service.EmailService;
import com.tamdao.utils.AppConstants;
import com.tamdao.utils.OtpUtil;
import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.tamdao.repository.UserRepository;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CartRepository cartRepository;
    private final JwtProvider jwtProvider;
    private final VerificationCodeRepository verificationCodeRepository;
    private final EmailService emailService;
    private final CustomUserServiceImpl customUserService;
    private final SellerRepository sellerRepository;


    @Override
    public void sentLoginOtp(String email, USER_ROLE role) throws Exception {
        String signingPrefix = AppConstants.SIGNING_PREFIX;

        if (email.startsWith(signingPrefix)) {
            email = email.substring(signingPrefix.length());

            if (USER_ROLE.ROLE_SELLER.equals(role)) {
                Seller seller = sellerRepository.findByEmail(email);
                if (seller == null) {
                    throw new SellerException(AppConstants.ERROR_SELLER_NOT_FOUND);
                }
            } else {
                User user = userRepository.findByEmail(email);
                if (user == null) {
                    throw new UserException(AppConstants.ERROR_USER_NOT_FOUND);
                }
            }
        } else {
            // Register flow - check if user already exists
            User user = userRepository.findByEmail(email);
            if (user != null) {
                throw new UserException(AppConstants.ERROR_USER_ALREADY_EXISTS);
            }
        }

        VerificationCode existingCode = verificationCodeRepository.findByEmail(email);

        if (existingCode != null) {
            verificationCodeRepository.delete(existingCode);
        }

        String otp = OtpUtil.generateOtp();

        VerificationCode verificationCode = VerificationCode.builder()
                .otp(otp)
                .email(email).build();
        verificationCodeRepository.save(verificationCode);

        emailService.sendOtpEmail(email, otp);
    }

    @Override
    public String createUser(SignupRequest request) throws Exception {
        VerificationCode verificationCode = verificationCodeRepository.findByEmail(request.getEmail());

        if (verificationCode == null || !verificationCode.getOtp().equals(request.getOtp())) {
            throw new UserException(AppConstants.ERROR_INVALID_OTP);
        }
        
        User user = userRepository.findByEmail(request.getEmail());

        if (user == null) {
            User createdUser = new User();
            createdUser.setEmail(request.getEmail());
            createdUser.setFullName(request.getFullName());
            createdUser.setRole(USER_ROLE.ROLE_CUSTOMER);
            createdUser.setMobile("");
            createdUser.setPassword(passwordEncoder.encode(request.getPassword()));


            user = userRepository.save(createdUser);
            Cart cart = Cart.builder().user(user).build();
            cartRepository.save(cart);
        } else {
            throw new UserException(AppConstants.ERROR_USER_ALREADY_EXISTS);
        }
        
        // Remove OTP after successful usage to check against replay attacks
        verificationCodeRepository.delete(verificationCode);

        List<GrantedAuthority> authorities = new ArrayList<>();
        authorities.add(new SimpleGrantedAuthority(USER_ROLE.ROLE_CUSTOMER.toString()));

        Authentication authentication = new UsernamePasswordAuthenticationToken(request.getEmail(), null, authorities);
        SecurityContextHolder.getContext().setAuthentication(authentication);
        
        return jwtProvider.generateToken(authentication);
    }

    @Override
    public AuthResponse signing(LoginRequest request) throws Exception {
        String username = request.getEmail();
        String otp = request.getOtp();

        Authentication authentication = authenticate(username, otp);
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String token = jwtProvider.generateToken(authentication);

        AuthResponse authResponse = AuthResponse.builder()
                .jwt(token)
                .message(AppConstants.MSG_LOGIN_SUCCESS)
                .build();

        Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();
        String roleName = authorities.isEmpty() ? null : authorities.iterator().next().getAuthority();

        authResponse.setRole(USER_ROLE.valueOf(roleName));
        return authResponse;
    }

    private Authentication authenticate(String username, String otp) throws Exception {
        UserDetails userDetails = customUserService.loadUserByUsername(username);

        String sellerPrefix = AppConstants.SELLER_PREFIX;
        if (username.startsWith(sellerPrefix)) {
            username = username.substring(sellerPrefix.length());
        }

        if (userDetails == null) {
            throw new UserException(AppConstants.ERROR_USER_NOT_FOUND);
        }

        VerificationCode verificationCode = verificationCodeRepository.findByEmail(username);

        if (verificationCode == null || !verificationCode.getOtp().equals(otp)) {
            throw new UserException(AppConstants.ERROR_INVALID_OTP);
        }
        
        // Remove OTP after successful usage
        verificationCodeRepository.delete(verificationCode);

        return new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
    }
}
