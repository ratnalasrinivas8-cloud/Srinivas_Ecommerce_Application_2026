package com.ecommerce.backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    
    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    public void sendOrderConfirmationEmail(String toEmail, Long orderId, Double totalAmount) {
        // Mock email sending
        logger.info("======================================================");
        logger.info("SIMULATING EMAIL SEND...");
        logger.info("To: {}", toEmail);
        logger.info("Subject: Order Confirmation - Order #{}", orderId);
        logger.info("Body: Thank you for your order! Your order #{} for ${} has been confirmed.", orderId, totalAmount);
        logger.info("======================================================");
    }
}
