package com.ma_replique.airsoft_backend.mappers;

import com.ma_replique.airsoft_backend.dtos.ProductDto;
import com.stripe.exception.StripeException;
import com.stripe.model.Price;
import com.stripe.model.Product;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;

public class ProductMapper {

    public static ProductDto mapToDto(Product stripeProduct) throws StripeException {
        Price price = Price.retrieve(stripeProduct.getDefaultPrice());
        Date creationDate = Date.from(Instant.ofEpochSecond(stripeProduct.getCreated()));
        boolean isNew = isProductNew(creationDate);

        return new ProductDto(
                stripeProduct.getId() == null ? "" : stripeProduct.getId(),
                stripeProduct.getDefaultPrice() == null ? "" : stripeProduct.getDefaultPrice(),
                stripeProduct.getName() == null ? "" : stripeProduct.getName(),
                stripeProduct.getDescription() == null ? "" : stripeProduct.getDescription(),
                stripeProduct.getMetadata().get("fps") == null ? null : stripeProduct.getMetadata().get("fps"),
                price.getRecurring() == null ? "" : price.getRecurring().getInterval(),
                stripeProduct.getImages().isEmpty() ? new ArrayList<>() : new ArrayList<>(stripeProduct.getImages()),
                price.getUnitAmount().doubleValue() / 100,
                isNew,
                stripeProduct.getMetadata().get("quantity") == null ? 0 : Integer.parseInt(stripeProduct.getMetadata().get("quantity"))
        );
    }

    private static boolean isProductNew(Date creationDate) {
        LocalDate currentDate = LocalDate.now();
        LocalDate productCreationDate = creationDate.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
        return productCreationDate.plusDays(30).isAfter(currentDate);
    }
}
