package com.accessories.backend.service;

import com.accessories.backend.entity.Accessory;
import com.accessories.backend.exception.ResourceNotFoundException;
import com.accessories.backend.repository.AccessoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AccessoryService {

    private final AccessoryRepository accessoryRepository;
    private final BrandService brandService;
    private final CategoryService categoryService;

    public List<Accessory> getAllAccessories() {
        return accessoryRepository.findAll();
    }

    public Accessory getAccessoryById(Long id) {
        return accessoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Accessory", id));
    }

    public List<Accessory> getAccessoriesByBrand(Long brandId) {
        return accessoryRepository.findByBrandId(brandId);
    }

    public List<Accessory> getAccessoriesByCategory(Long categoryId) {
        return accessoryRepository.findByCategoryId(categoryId);
    }

    public List<Accessory> getAccessoriesByType(String type) {
        return accessoryRepository.findByType(type);
    }

    public List<Accessory> searchAccessories(String keyword) {
        return accessoryRepository.searchByName(keyword);
    }

    public List<Accessory> getAccessoriesByPriceRange(BigDecimal min, BigDecimal max) {
        return accessoryRepository.findByPriceBetween(min, max);
    }

    public Accessory createAccessory(Accessory accessory) {
        brandService.getBrandById(accessory.getBrand().getId());
        categoryService.getCategoryById(accessory.getCategory().getId());
        return accessoryRepository.save(accessory);
    }

    public Accessory updateAccessory(Long id, Accessory accessoryDetails) {
        Accessory accessory = getAccessoryById(id);
        accessory.setName(accessoryDetails.getName());
        accessory.setPrice(accessoryDetails.getPrice());
        accessory.setStock(accessoryDetails.getStock());
        accessory.setType(accessoryDetails.getType());
        accessory.setDescription(accessoryDetails.getDescription());
        accessory.setImageUrl(accessoryDetails.getImageUrl());
        if (accessoryDetails.getBrand() != null) {
            brandService.getBrandById(accessoryDetails.getBrand().getId());
            accessory.setBrand(accessoryDetails.getBrand());
        }
        if (accessoryDetails.getCategory() != null) {
            categoryService.getCategoryById(accessoryDetails.getCategory().getId());
            accessory.setCategory(accessoryDetails.getCategory());
        }
        return accessoryRepository.save(accessory);
    }

    public void deleteAccessory(Long id) {
        Accessory accessory = getAccessoryById(id);
        accessoryRepository.delete(accessory);
    }
}