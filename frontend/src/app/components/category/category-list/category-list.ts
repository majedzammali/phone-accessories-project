import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Category } from '../../../models/category.model';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css'
})
export class CategoryList implements OnInit {
  categories: Category[] = [];
  showForm = false;
  editMode = false;
  selectedCategory: Category = { name: '', description: '' };

  constructor(private categoryService: CategoryService) {}

  ngOnInit() { this.loadCategories(); }

  loadCategories() {
    this.categoryService.getAll().subscribe(data => this.categories = data);
  }

  openCreate() {
    this.editMode = false;
    this.selectedCategory = { name: '', description: '' };
    this.showForm = true;
  }

  openEdit(category: Category) {
    this.editMode = true;
    this.selectedCategory = { ...category };
    this.showForm = true;
  }

  save() {
    if (this.editMode && this.selectedCategory.id) {
      this.categoryService.update(this.selectedCategory.id, this.selectedCategory)
        .subscribe(() => { this.loadCategories(); this.showForm = false; });
    } else {
      this.categoryService.create(this.selectedCategory)
        .subscribe(() => { this.loadCategories(); this.showForm = false; });
    }
  }

  delete(id: number) {
    if (confirm('Supprimer cette catégorie ?')) {
      this.categoryService.delete(id).subscribe(() => this.loadCategories());
    }
  }
}