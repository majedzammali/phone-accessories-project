import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Brand } from '../../../models/brand.model';
import { BrandService } from '../../../services/brand.service';

@Component({
  selector: 'app-brand-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './brand-list.html',
  styleUrl: './brand-list.css'
})
export class BrandList implements OnInit {
  brands: Brand[] = [];
  showForm = false;
  editMode = false;
  selectedBrand: Brand = { name: '', description: '', country: '' };

  constructor(private brandService: BrandService) {}

  ngOnInit() { this.loadBrands(); }

  loadBrands() {
    this.brandService.getAll().subscribe(data => this.brands = data);
  }

  openCreate() {
    this.editMode = false;
    this.selectedBrand = { name: '', description: '', country: '' };
    this.showForm = true;
  }

  openEdit(brand: Brand) {
    this.editMode = true;
    this.selectedBrand = { ...brand };
    this.showForm = true;
  }

  save() {
    if (this.editMode && this.selectedBrand.id) {
      this.brandService.update(this.selectedBrand.id, this.selectedBrand)
        .subscribe(() => { this.loadBrands(); this.showForm = false; });
    } else {
      this.brandService.create(this.selectedBrand)
        .subscribe(() => { this.loadBrands(); this.showForm = false; });
    }
  }

  delete(id: number) {
    if (confirm('Supprimer cette marque ?')) {
      this.brandService.delete(id).subscribe(() => this.loadBrands());
    }
  }
}