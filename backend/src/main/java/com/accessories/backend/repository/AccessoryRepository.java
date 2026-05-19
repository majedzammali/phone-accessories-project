package com.accessories.backend.repository;

import com.accessories.backend.entity.Accessory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface AccessoryRepository extends JpaRepository<Accessory, Long> {

    List<Accessory> findByBrandId(Long brandId);

    List<Accessory> findByCategoryId(Long categoryId);

    List<Accessory> findByType(String type);

    List<Accessory> findByStockGreaterThan(Integer stock);

    List<Accessory> findByPriceBetween(BigDecimal min, BigDecimal max);

    @Query("SELECT a FROM Accessory a WHERE LOWER(a.name) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Accessory> searchByName(String keyword);
}
