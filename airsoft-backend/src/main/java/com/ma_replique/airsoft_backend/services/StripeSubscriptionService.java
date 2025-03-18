package com.ma_replique.airsoft_backend.services;

import com.ma_replique.airsoft_backend.dtos.CheckoutDto;
import com.ma_replique.airsoft_backend.dtos.PaymentDto;
import com.ma_replique.airsoft_backend.mappers.CheckoutPaymentMapper;
import com.stripe.exception.StripeException;
import com.stripe.model.Price;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class StripeSubscriptionService {

    public Map<String, String> subscription(CheckoutDto checkoutDto) throws StripeException {
        PaymentDto payment = CheckoutPaymentMapper.mapToPayment(checkoutDto);

        SessionCreateParams params = SessionCreateParams.builder()
                .addPaymentMethodType(SessionCreateParams.PaymentMethodType.CARD)
                .setMode(SessionCreateParams.Mode.SUBSCRIPTION)
                .setSuccessUrl(payment.getSuccessUrl())
                .setCancelUrl(payment.getCancelUrl())
                .addLineItem(getLineItem(payment))
                .setBillingAddressCollection(SessionCreateParams.BillingAddressCollection.REQUIRED)
                .setAllowPromotionCodes(true)
                .build();

        Session session = Session.create(params);
        Map<String, String> responseData = new HashMap<>();
        responseData.put("id", session.getId());
        return responseData;
    }

    private static SessionCreateParams.LineItem getLineItem(PaymentDto payment) {
        return SessionCreateParams.LineItem.builder()
                .setPriceData(
                        SessionCreateParams.LineItem.PriceData.builder()
                                .setCurrency(payment.getCurrency())
                                .setProductData(
                                        SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                                .setName(payment.getName())
                                                .build()
                                )
                                .setRecurring(
                                        SessionCreateParams.LineItem.PriceData.Recurring.builder()
                                                .setInterval(SessionCreateParams.LineItem.PriceData.Recurring.Interval.MONTH)
                                                .build()
                                )
                                .setUnitAmount(payment.getAmount())
                                .build()
                )
                .setQuantity(payment.getQuantity())
                .build();
    }
}
