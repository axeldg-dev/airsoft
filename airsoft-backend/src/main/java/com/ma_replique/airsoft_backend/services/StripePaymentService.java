package com.ma_replique.airsoft_backend.services;

import com.ma_replique.airsoft_backend.dtos.CheckoutDto;
import com.ma_replique.airsoft_backend.dtos.PaymentDto;
import com.ma_replique.airsoft_backend.mappers.CheckoutPaymentMapper;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class StripePaymentService {

    public Map<String, String> payment(List<CheckoutDto> checkoutDtos) throws StripeException {
        List<PaymentDto> paymentDtos = getPrice(checkoutDtos);

        SessionCreateParams params = SessionCreateParams.builder()
                .addPaymentMethodType(SessionCreateParams.PaymentMethodType.CARD)
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl(paymentDtos.getFirst().getSuccessUrl())
                .setCancelUrl(paymentDtos.getFirst().getCancelUrl())
                .addAllLineItem(getLineItems(paymentDtos))
                .setBillingAddressCollection(SessionCreateParams.BillingAddressCollection.REQUIRED)
                .setAllowPromotionCodes(true)
                .setUiMode(SessionCreateParams.UiMode.EMBEDDED)
                .build();

        Session session = Session.create(params);
        Map<String, String> responseData = new HashMap<>();
        responseData.put("id", session.getId());
        return responseData;
    }

    public List<PaymentDto> getPrice(List<CheckoutDto> checkoutDtos) {
        ArrayList<PaymentDto> paymentDtos = new ArrayList<>();

        checkoutDtos.forEach(checkoutDto -> {
            try {
                paymentDtos.add(CheckoutPaymentMapper.mapToPayment(checkoutDto));
            } catch (StripeException e) {
                throw new RuntimeException(e);
            }
        });

        return paymentDtos;
    }

    private List<SessionCreateParams.LineItem> getLineItems(List<PaymentDto> paymentDtos) {
        ArrayList<SessionCreateParams.LineItem> lineItems = new ArrayList<>();

        paymentDtos.forEach(paymentDto -> {
            lineItems.add(
                    SessionCreateParams.LineItem.builder().setQuantity(paymentDto.getQuantity())
                            .setPriceData(
                                    SessionCreateParams.LineItem.PriceData.builder()
                                            .setCurrency(paymentDto.getCurrency()).setUnitAmount(paymentDto.getAmount())
                                            .setProductData(SessionCreateParams.LineItem.PriceData.ProductData
                                                    .builder().setName(paymentDto.getName()).build())
                                            .build())
                            .build()
            );
        });
        return lineItems;
    }
}
