package com.ma_replique.airsoft_backend.controllers;

import com.ma_replique.airsoft_backend.dtos.CheckoutDto;
import com.ma_replique.airsoft_backend.dtos.PaymentDto;
import com.ma_replique.airsoft_backend.services.StripePaymentService;
import com.ma_replique.airsoft_backend.services.StripeSubscriptionService;
import com.stripe.exception.StripeException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping(value = "/api/subscription")
public class StripeSubscriptionController {

    private final StripeSubscriptionService stripeSubscriptionService = new StripeSubscriptionService();

    @PostMapping
    public Map<String, String> subscriptionWithCheckoutPage(@RequestBody CheckoutDto checkoutDto) throws StripeException {
        return stripeSubscriptionService.subscription(checkoutDto);
    }
}