package com.tamdao.utils;

import java.util.Random;

public class OtpUtil {

    public static String generateOtp() {
        int otpLength = 6;

        Random random = new Random();

        StringBuilder otp = new StringBuilder();

        for (int i = 0; i < otpLength; i++) {
            otp.append(random.nextInt(10));
        }
        
        // TEST HACK: Write OTP to file for E2E testing
        try (java.io.FileWriter fw = new java.io.FileWriter("otp.txt")) {
            fw.write(otp.toString());
        } catch (java.io.IOException e) {
            e.printStackTrace();
        }
        
        return otp.toString();
    }
}
