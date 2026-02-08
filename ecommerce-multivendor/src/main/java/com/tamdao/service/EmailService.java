package com.tamdao.service;

import com.tamdao.utils.AppConstants;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.MailException;
import org.springframework.mail.MailSendException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.context.Context;
import org.thymeleaf.spring6.SpringTemplateEngine;

import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
public class EmailService {
    private final JavaMailSender mailSender;
    private final SpringTemplateEngine templateEngine;

    @Async
    public void sendOtpEmail(String userEmail, String otp) throws MessagingException {

        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());

            Context context = new Context();
            context.setVariable("subject", AppConstants.EMAIL_SUBJECT_OTP);
            context.setVariable("otp", otp);

            String html = templateEngine.process("otp-email", context);

            helper.setTo(userEmail);
            helper.setSubject(AppConstants.EMAIL_SUBJECT_OTP);
            helper.setText(html, true);

            mailSender.send(mimeMessage);
        } catch (MailException e) {
            throw new MailSendException("Failed to send OTP email", e);
        }
    }

    @Async
    public void sendSellerVerificationEmail(String userEmail, String otp, String verificationUrl) throws MessagingException {

        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());

            Context context = new Context();
            context.setVariable("subject", AppConstants.EMAIL_SUBJECT_SELLER_VERIFICATION);
            context.setVariable("otp", otp);
            context.setVariable("verificationUrl", verificationUrl);

            String html = templateEngine.process("seller-verify-email", context);

            helper.setTo(userEmail);
            helper.setSubject(AppConstants.EMAIL_SUBJECT_SELLER_VERIFICATION);
            helper.setText(html, true);

            mailSender.send(mimeMessage);
        } catch (MailException e) {
            throw new MailSendException("Failed to send seller verification email", e);
        }
    }
}
