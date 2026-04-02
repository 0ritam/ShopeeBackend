import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CategoryService } from '../../../core/services/category.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Category } from '../../../core/models/category.model';
import { ConfirmationDialogComponent } from '../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmationDialogComponent],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss'
})
export class CategoryFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);
  private notification = inject(NotificationService);

  categoryForm!: FormGroup;
  categories: Category[] = [];
  loading = false;
  deleteTarget: Category | null = null;
  showDeleteDialog = false;

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      name: ['', [Validators.required]],
      image: ['', [Validators.required]]
    });
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => this.categories = data
    });
  }

  onSubmit(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.categoryService.create(this.categoryForm.value).subscribe({
      next: (created) => {
        this.categories.push(created);
        this.categoryForm.reset();
        this.notification.success('Category created');
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  confirmDelete(cat: Category): void {
    this.deleteTarget = cat;
    this.showDeleteDialog = true;
  }

  onConfirmDelete(): void {
    if (!this.deleteTarget) return;
    this.showDeleteDialog = false;
    this.categoryService.delete(this.deleteTarget.categoryId).subscribe({
      next: () => {
        this.categories = this.categories.filter(c => c.categoryId !== this.deleteTarget!.categoryId);
        this.notification.success('Category deleted');
        this.deleteTarget = null;
      }
    });
  }

  onCancelDelete(): void {
    this.showDeleteDialog = false;
    this.deleteTarget = null;
  }
}
