package com.ecommerce.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @PostMapping("/mock")
    public ResponseEntity<?> mockPayment(@RequestBody Map<String, Object> payload) {
        // This is a simple mock simulating Stripe/Razorpay backend processing
        Double amount = Double.parseDouble(payload.get("amount").toString());
        
        if (amount <= 0) {
            return ResponseEntity.badRequest().body(Map.of("status", "FAILED", "message", "Invalid amount"));
        }

        // Simulate a successful payment transaction
        Map<String, String> response = new HashMap<>();
        response.put("status", "SUCCESS");
        response.put("transactionId", "txn_" + UUID.randomUUID().toString().replace("-", "").substring(0, 16));
        response.put("message", "Payment processed successfully (Mock)");

        return ResponseEntity.ok(response);
    }
}
