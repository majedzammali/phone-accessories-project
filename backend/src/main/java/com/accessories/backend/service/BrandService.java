package com.accessories.backend.service;

import com.accessories.backend.entity.Brand;
import com.accessories.backend.exception.DuplicateResourceException;
import com.accessories.backend.exception.ResourceNotFoundException;
import com.accessories.backend.repository.BrandRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.CachePut;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BrandService {

    private final BrandRepository brandRepository;

    @Cacheable(value = "brands")
    public List<Brand> getAllBrands() {
        return brandRepository.findAll();
    }

    @Cacheable(value = "brand", key = "#id")
    public Brand getBrandById(Long id) {
        return brandRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Brand", id));
    }

    public Brand createBrand(Brand brand) {
        if (brandRepository.existsByNameIgnoreCase(brand.getName())) {
            throw new DuplicateResourceException(
                "Brand already exists with name: " + brand.getName());
        }
        return brandRepository.save(brand);
    }

    @CachePut(value = "brand", key = "#id")
    @CacheEvict(value = "brands", allEntries = true)
    public Brand updateBrand(Long id, Brand brandDetails) {
        Brand brand = getBrandById(id);
        brand.setName(brandDetails.getName());
        brand.setDescription(brandDetails.getDescription());
        brand.setCountry(brandDetails.getCountry());
        return brandRepository.save(brand);
    }

    @CacheEvict(value = {"brands", "brand"}, allEntries = true)
    public void deleteBrand(Long id) {
        Brand brand = getBrandById(id);
        brandRepository.delete(brand);
    }
}