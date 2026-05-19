import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Accessory } from '../../../models/accessory.model';
import { Brand } from '../../../models/brand.model';
import { Category } from '../../../models/category.model';
import { AccessoryService } from '../../../services/accessory.service';
import { BrandService } from '../../../services/brand.service';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-accessory-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './accessory-list.html',
  styleUrl: './accessory-list.css'
})
export class AccessoryList implements OnInit {
  accessories: Accessory[] = [];
  brands: Brand[] = [];
  categories: Category[] = [];
  showForm = false;
  editMode = false;
  searchKeyword = '';
  selectedAccessory: Accessory = {
    name: '', price: 0, stock: 0, type: '',
    description: '', brand: { name: '' }, category: { name: '' }
  };
  selectedBrandId: number = 0;
  selectedCategoryId: number = 0;

  constructor(
    private accessoryService: AccessoryService,
    private brandService: BrandService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.loadAccessories();
    this.brandService.getAll().subscribe(data => this.brands = data);
    this.categoryService.getAll().subscribe(data => this.categories = data);
  }

  loadAccessories() {
    this.accessoryService.getAll().subscribe(data => this.accessories = data);
  }

  search() {
    if (this.searchKeyword.trim()) {
      this.accessoryService.search(this.searchKeyword)
        .subscribe(data => this.accessories = data);
    } else {
      this.loadAccessories();
    }
  }

  openCreate() {
    this.editMode = false;
    this.selectedAccessory = {
      name: '', price: 0, stock: 0, type: '',
      description: '', brand: { name: '' }, category: { name: '' }
    };
    this.selectedBrandId = 0;
    this.selectedCategoryId = 0;
    this.showForm = true;
  }

  openEdit(acc: Accessory) {
    this.editMode = true;
    this.selectedAccessory = { ...acc };
    this.selectedBrandId = acc.brand?.id || 0;
    this.selectedCategoryId = acc.category?.id || 0;
    this.showForm = true;
  }

  save() {
    this.selectedAccessory.brand = { id: this.selectedBrandId, name: '' };
    this.selectedAccessory.category = { id: this.selectedCategoryId, name: '' };
    if (this.editMode && this.selectedAccessory.id) {
      this.accessoryService.update(this.selectedAccessory.id, this.selectedAccessory)
        .subscribe(() => { this.loadAccessories(); this.showForm = false; });
    } else {
      this.accessoryService.create(this.selectedAccessory)
        .subscribe(() => { this.loadAccessories(); this.showForm = false; });
    }
  }

  delete(id: number) {
    if (confirm('Supprimer cet accessoire ?')) {
      this.accessoryService.delete(id).subscribe(() => this.loadAccessories());
    }
  }

  getBrandName(brandId: number): string {
    return this.brands.find(b => b.id === brandId)?.name || '';
  }

  getCategoryName(categoryId: number): string {
    return this.categories.find(c => c.id === categoryId)?.name || '';
  }
}