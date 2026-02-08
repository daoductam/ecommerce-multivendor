package com.tamdao.controller;

import com.tamdao.domain.AccountStatus;
import com.tamdao.response.ApiResponse;
import com.tamdao.dto.response.AuthResponse;
import com.tamdao.dto.resquest.LoginRequest;
import com.tamdao.entity.Seller;
import com.tamdao.entity.SellerReport;
import com.tamdao.entity.VerificationCode;
import com.tamdao.exception.SellerException;
import com.tamdao.repository.VerificationCodeRepository;
import com.tamdao.service.AuthService;
import com.tamdao.service.EmailService;
import com.tamdao.service.SellerReportService;
import com.tamdao.service.SellerService;
import com.tamdao.utils.AppConstants;
import com.tamdao.utils.OtpUtil;
import jakarta.mail.MessagingException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/sellers")
public class SellerController {
    private final SellerService sellerService;
    private final VerificationCodeRepository verificationCodeRepository;
    private final AuthService authService;
    private final EmailService emailService;
    private final SellerReportService sellerReportService;


    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> loginSeller(
            @RequestBody @Valid LoginRequest request

            ) throws Exception {
        String otp = request.getOtp();
        String email = request.getEmail();

        request.setEmail(AppConstants.SELLER_PREFIX + email);
        AuthResponse authResponse =  authService.signing(request);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_LOGIN_SUCCESS, authResponse));
    }

    @PatchMapping("/verify/{otp}")
    public ResponseEntity<ApiResponse<Seller>> verifySellerEmail(
            @PathVariable String otp
    ) throws Exception {
        VerificationCode verificationCode = verificationCodeRepository.findByOtp(otp);

        if (verificationCode == null || !verificationCode.getOtp().equals(otp)) {
            throw new Exception(AppConstants.ERROR_INVALID_OTP);
        }

        Seller seller = sellerService.verifyEmail(verificationCode.getEmail(),otp);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_VERIFICATION_SUCCESS, seller));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Seller>> createSeller(@RequestBody Seller seller)
    throws Exception, MessagingException {
        Seller savedSeller = sellerService.createSeller(seller);

        String otp = OtpUtil.generateOtp();

        VerificationCode verificationCode = new VerificationCode();
        verificationCode.setOtp(otp);
        verificationCode.setEmail(seller.getEmail());
        verificationCodeRepository.save(verificationCode);

        String  frontend_url = AppConstants.FRONTEND_VERIFY_SELLER_URL + verificationCode.getOtp();

        emailService.sendSellerVerificationEmail(seller.getEmail(), verificationCode.getOtp(), frontend_url);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(true, AppConstants.MSG_SELLER_CREATED_VERIFY, savedSeller));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Seller>> getSellerById(@PathVariable Long id) throws SellerException {
        Seller seller = sellerService.getSellerById(id);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, seller));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<Seller>> getSellerByJwt(
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, seller));
    }

    @GetMapping("/report")
    public ResponseEntity<ApiResponse<SellerReport>> getSellerReport(
            @RequestHeader("Authorization" )String jwt) throws Exception  {

        Seller seller = sellerService.getSellerProfile(jwt);
        SellerReport report = sellerReportService.getSellerReport(seller);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, report));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Seller>>> getAllSellers(
            @RequestParam(required = false)AccountStatus status
            ) {
        List<Seller> sellers  = sellerService.getAllSellers(status);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, sellers));
    }

    @PatchMapping
    public ResponseEntity<ApiResponse<Seller>> updateSeller(
            @RequestHeader("Authorization") String jwt,
            @RequestBody Seller seller
    ) throws Exception {

        Seller profile = sellerService.getSellerProfile(jwt);
        Seller updatedSeller =sellerService.updateSeller(profile.getId(), seller);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_UPDATED_SUCCESS, updatedSeller));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) throws Exception {
        sellerService.deleteSeller(id);
        return ResponseEntity.noContent().build();
    }


}
