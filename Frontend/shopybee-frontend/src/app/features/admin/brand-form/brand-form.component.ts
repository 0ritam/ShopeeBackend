import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MobileCategoryService } from '../../../core/services/mobile-category.service';
import { CategoryService } from '../../../core/services/category.service';
import { NotificationService } from '../../../core/services/notification.service';
import { MobileCategory } from '../../../core/models/mobile-category.model';
import { Category } from '../../../core/models/category.model';

@Component({
  selector: 'app-brand-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './brand-form.component.html',
  styleUrl: './brand-form.component.scss'
})
export class BrandFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private mobileCategoryService = inject(MobileCategoryService);
  private categoryService = inject(CategoryService);
  private notification = inject(NotificationService);

  brandForm!: FormGroup;
  categories: Category[] = [];
  brands: MobileCategory[] = [];
  loading = false;

  ngOnInit(): void {
    this.brandForm = this.fb.group({
      categoryId: [0, [Validators.required, Validators.min(1)]],
      name: ['', [Validators.required]],
      logo: ['', [Validators.required]]
    });

    this.categoryService.getAll().subscribe({
      next: (data) => this.categories = data
    });

    this.mobileCategoryService.getAll().subscribe({
      next: (data) => this.brands = data
    });
  }

  onSubmit(): void {
    if (this.brandForm.invalid) {
      this.brandForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.mobileCategoryService.create(this.brandForm.value).subscribe({
      next: (created) => {
        this.brands.push(created);
        this.brandForm.reset({ categoryId: 0 });
        this.notification.success('Brand created');
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
