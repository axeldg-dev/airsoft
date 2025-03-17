package com.ma_replique.airsoft_backend.controllers;

import com.ma_replique.airsoft_backend.dtos.CheckoutDto;
import com.ma_replique.airsoft_backend.dtos.PaymentDto;
import com.ma_replique.airsoft_backend.services.StripePaymentService;
import com.stripe.exception.StripeException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping(value = "/api/payment")
public class StripePaymentController {

    private final StripePaymentService stripePaymentService = new StripePaymentService();

    @PostMapping
    public Map<String, String> paymentWithCheckoutPage(@RequestBody List<CheckoutDto> checkoutDtos) throws StripeException {
        List<PaymentDto> paymentDtos = stripePaymentService.getPrice(checkoutDtos);
        return stripePaymentService.payment(paymentDtos);
    }
}