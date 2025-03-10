package com.ma_replique.airsoft_backend.controllers;

import com.ma_replique.airsoft_backend.services.StripeProductService;
import com.stripe.exception.StripeException;
import com.stripe.model.Product;
import com.ma_replique.airsoft_backend.dtos.ProductDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class StripeProductController {

    @Autowired
    private StripeProductService stripeProductService;

    @GetMapping
    public List<ProductDto> getProducts() throws StripeException {
        return stripeProductService.listProducts();
    }

    @GetMapping("/{id}")
    public ProductDto getProduct(@PathVariable String id) throws StripeException {
        return stripeProductService.getProduct(id);
    }
}
