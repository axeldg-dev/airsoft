package com.ma_replique.airsoft_backend.mappers;

import com.ma_replique.airsoft_backend.dtos.CheckoutDto;
import com.ma_replique.airsoft_backend.dtos.PaymentDto;
import com.stripe.exception.StripeException;
import com.stripe.model.Price;
import com.stripe.model.Product;

public class CheckoutPaymentMapper {

    public static PaymentDto mapToPayment(CheckoutDto checkoutDto) throws StripeException {
        Product product = Product.retrieve(checkoutDto.getProductId());
        Price price = Price.retrieve(product.getDefaultPrice());
        return new PaymentDto(
                checkoutDto.getProductId(),
                product.getName(),
                checkoutDto.getCurrency(),
                checkoutDto.getSuccessUrl(),
                checkoutDto.getCancelUrl(),
                price.getUnitAmount(),
                checkoutDto.getQuantity()
        );
    }

}
