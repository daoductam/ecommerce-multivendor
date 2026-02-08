package com.tamdao.service.impl;

import com.tamdao.config.JwtProvider;
import com.tamdao.domain.AccountStatus;
import com.tamdao.domain.USER_ROLE;
import com.tamdao.entity.Address;
import com.tamdao.entity.Seller;
import com.tamdao.exception.SellerException;
import com.tamdao.repository.AddressRepository;
import com.tamdao.repository.SellerRepository;
import com.tamdao.service.SellerService;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class SellerServiceImpl implements SellerService {

    private final SellerRepository sellerRepository;
    private final JwtProvider jwtProvider;
    private final PasswordEncoder passwordEncoder;
    private final AddressRepository addressRepository;

    @Override
    public Seller getSellerProfile(String jwt) throws Exception {
        String email = jwtProvider.getEmailFromJwtToken(jwt);
        return this.getSellerByEmail(email);
    }

    @Override
    public Seller createSeller(Seller seller) throws Exception {
        Seller sellerExist = sellerRepository.findByEmail(seller.getEmail());
        if (sellerExist != null) {
            throw new SellerException(AppConstants.ERROR_SELLER_ALREADY_EXISTS);
        }
        Address savedAddress = addressRepository.save(seller.getPickupAddress());

        Seller newSeller = Seller.builder()
                .email(seller.getEmail())
                .password(passwordEncoder.encode(seller.getPassword()))
                .sellerName(seller.getSellerName())
                .pickupAddress(savedAddress)
                .MST(seller.getMST())
                .role(USER_ROLE.ROLE_SELLER)
                .mobile(seller.getMobile())
                .bankDetails(seller.getBankDetails())
                .businessDetails(seller.getBusinessDetails())
                .accountStatus(AccountStatus.PENDING_VERIFICATION)
                .build();
        return sellerRepository.save(newSeller);
    }

    @Override
    public Seller getSellerById(Long id) throws SellerException {
        return sellerRepository.findById(id)
                .orElseThrow(() -> new SellerException(AppConstants.ERROR_SELLER_NOT_FOUND));
    }

    @Override
    public Seller getSellerByEmail(String email) throws Exception {
        Seller seller = sellerRepository.findByEmail(email);
        if (seller == null) {
            throw new SellerException(AppConstants.ERROR_SELLER_NOT_FOUND);
        }
        return seller;
    }

    @Override
    public List<Seller> getAllSellers(AccountStatus status) {
        return sellerRepository.findByAccountStatus(status);
    }

    @Override
    public Seller updateSeller(Long id, Seller seller) throws Exception {
        Seller existingSeller = this.getSellerById(id);

        if (seller.getSellerName() != null) {
            existingSeller.setSellerName(seller.getSellerName());
        }
        if (seller.getMobile() != null) {
            existingSeller.setMobile(seller.getMobile());
        }
        if (seller.getEmail() != null) {
            existingSeller.setEmail(seller.getEmail());
        }

        if (seller.getBusinessDetails() != null
                && seller.getBusinessDetails().getBusinessName() != null) {
            existingSeller.getBusinessDetails().setBusinessName(
                    seller.getBusinessDetails().getBusinessName()
            );
        }

        if (seller.getBankDetails() != null
                && seller.getBankDetails().getAccountHolderName() != null
                && seller.getBankDetails().getAccountNumber() != null) {

            existingSeller.getBankDetails().setAccountHolderName(
                    seller.getBankDetails().getAccountHolderName()
            );

            existingSeller.getBankDetails().setAccountNumber(
                    seller.getBankDetails().getAccountNumber()
            );
        }

        if (seller.getPickupAddress() != null
                && seller.getPickupAddress().getStreetAddress() != null
                && seller.getPickupAddress().getMobile() != null
                && seller.getPickupAddress().getProvince() != null
                && seller.getPickupAddress().getDistrict() != null
                && seller.getPickupAddress().getWard() != null) {

            existingSeller.getPickupAddress()
                    .setStreetAddress(seller.getPickupAddress().getStreetAddress());
            existingSeller.getPickupAddress().setMobile(seller.getPickupAddress().getMobile());
            existingSeller.getPickupAddress().setProvince(seller.getPickupAddress().getProvince());
            existingSeller.getPickupAddress().setDistrict(seller.getPickupAddress().getDistrict());
            existingSeller.getPickupAddress().setWard(seller.getPickupAddress().getWard());

        }

        if (seller.getMST() != null) {
            existingSeller.setMST(seller.getMST());
        }

        return sellerRepository.save(existingSeller);
    }

    @Override
    public void deleteSeller(Long id) throws Exception {
        Seller seller = getSellerById(id);
        sellerRepository.delete(seller);
    }

    @Override
    public Seller verifyEmail(String email, String otp) throws Exception {
        Seller seller = getSellerByEmail(email);
        seller.setEmailVerified(true);
        return sellerRepository.save(seller);
    }

    @Override
    public Seller updateSellerAccountStatus(Long sellerId, AccountStatus status) throws Exception {
        Seller seller = getSellerById(sellerId);
        seller.setAccountStatus(status);
        return sellerRepository.save(seller);
    }
}
