package com.ma_replique.airsoft_backend.dtos;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class CheckoutDto {
    private String productId;
    private String currency;
    private String cancelUrl;
    private String successUrl;
    private int quantity;
}