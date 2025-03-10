package com.ma_replique.airsoft_backend.mappers;

import com.ma_replique.airsoft_backend.dtos.ProductDto;
import com.stripe.exception.StripeException;
import com.stripe.model.Price;
import com.stripe.model.Product;
import com.stripe.model.Subscription;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.TreeMap;

public class ProductMapper {

    public static ProductDto mapToDto(Product stripeProduct) throws StripeException {
        Price price = Price.retrieve(stripeProduct.getDefaultPrice());
        return new ProductDto(
                stripeProduct.getId(),
                stripeProduct.getDefaultPrice(),
                stripeProduct.getName(),
                stripeProduct.getDescription(),
                stripeProduct.getMetadata().get("fps").isEmpty() ? null : stripeProduct.getMetadata().get("fps"),
                price.getRecurring() == null ? "" : price.getRecurring().getInterval(),
                stripeProduct.getImages().isEmpty() ? new ArrayList<>() : (ArrayList<String>) stripeProduct.getImages(),
                price.getUnitAmount().doubleValue() / 100,
                stripeProduct.getMetadata().get("new").isEmpty() ? false : Boolean.parseBoolean(stripeProduct.getMetadata().get("new")),
                stripeProduct.getMetadata().get("stock").isEmpty() ? false : Boolean.parseBoolean(stripeProduct.getMetadata().get("stock"))
        );
    }
}
