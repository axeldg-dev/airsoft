package com.ma_replique.airsoft_backend.services;

import com.stripe.exception.StripeException;
import com.stripe.model.Product;
import com.stripe.param.ProductCreateParams;
import com.ma_replique.airsoft_backend.dtos.ProductDto;
import com.ma_replique.airsoft_backend.mappers.ProductMapper;
import lombok.SneakyThrows;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@Service
public class StripeProductService {

    public List<ProductDto> listProducts() throws StripeException {
        List<Product> products = Product.list(new HashMap<>()).getData();
        ArrayList<ProductDto> productDtos = new ArrayList<>();
        for (Product product : products) {
            productDtos.add(ProductMapper.mapToDto(product));
        }
        return productDtos;
    }

    public ProductDto getProduct(String productId) throws StripeException {
        return ProductMapper.mapToDto(Product.retrieve(productId));
    }
}
