package com.ma_replique.airsoft_backend.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.TreeMap;

@Getter
@Setter
@AllArgsConstructor
public class ProductDto {
    private String id;
    private String priceId;
    private String name;
    private String description;
    private String fps;
    private String interval;
    private ArrayList<String> images;
    private double price;
    private boolean isNew;
    private boolean inStock;
}
