package com.accessories.backend.controller;

import com.accessories.backend.entity.Accessory;
import com.accessories.backend.service.AccessoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/accessories")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AccessoryController {

    private final AccessoryService accessoryService;

    @GetMapping
    public ResponseEntity<List<Accessory>> getAllAccessories() {
        return ResponseEntity.ok(accessoryService.getAllAccessories());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Accessory> getAccessoryById(@PathVariable Long id) {
        return ResponseEntity.ok(accessoryService.getAccessoryById(id));
    }

    @GetMapping("/brand/{brandId}")
    public ResponseEntity<List<Accessory>> getByBrand(@PathVariable Long brandId) {
        return ResponseEntity.ok(accessoryService.getAccessoriesByBrand(brandId));
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Accessory>> getByCategory(
            @PathVariable Long categoryId) {
        return ResponseEntity.ok(
                accessoryService.getAccessoriesByCategory(categoryId));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Accessory>> getByType(@PathVariable String type) {
        return ResponseEntity.ok(accessoryService.getAccessoriesByType(type));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Accessory>> search(@RequestParam String keyword) {
        return ResponseEntity.ok(accessoryService.searchAccessories(keyword));
    }

    @GetMapping("/price-range")
    public ResponseEntity<List<Accessory>> getByPriceRange(
            @RequestParam BigDecimal min,
            @RequestParam BigDecimal max) {
        return ResponseEntity.ok(
                accessoryService.getAccessoriesByPriceRange(min, max));
    }

    @PostMapping
    public ResponseEntity<Accessory> createAccessory(
            @Valid @RequestBody Accessory accessory) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(accessoryService.createAccessory(accessory));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Accessory> updateAccessory(
            @PathVariable Long id,
            @Valid @RequestBody Accessory accessory) {
        return ResponseEntity.ok(accessoryService.updateAccessory(id, accessory));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAccessory(@PathVariable Long id) {
        accessoryService.deleteAccessory(id);
        return ResponseEntity.noContent().build();
    }
}