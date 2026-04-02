import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MobileService } from '../../../core/services/mobile.service';
import { MobileCategoryService } from '../../../core/services/mobile-category.service';
import { NotificationService } from '../../../core/services/notification.service';
import { MobileCategory } from '../../../core/models/mobile-category.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private mobileService = inject(MobileService);
  private mobileCategoryService = inject(MobileCategoryService);
  private notification = inject(NotificationService);

  productForm!: FormGroup;
  brands: MobileCategory[] = [];
  loading = false;

  ngOnInit(): void {
    this.productForm = this.fb.group({
      brandId: [0, [Validators.required, Validators.min(1)]],
      name: ['', [Validators.required]],
      mainImage: ['', [Validators.required]],
      description: [''],
      ram: [0, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(1)]],
      storage: [0, [Validators.required, Validators.min(1)]],
      brand: ['', [Validators.required]],
      batteryDetail: [''],
      batteryBackup: [0],
      quantity: [1, [Validators.required, Validators.min(0)]],
      warranty: [1],
      discount: [0, [Validators.min(0), Validators.max(100)]],
      operatingSystem: [''],
      processor: [''],
      display: [''],
      type: ['mobile'],
      simCardSlot: ['Dual'],
      frontCamera: [0],
      rearCamera: [0],
      itemsInBox: [''],
      images: ['']
    });

    this.mobileCategoryService.getAll().subscribe({
      next: (data) => this.brands = data
    });
  }

  onBrandSelected(): void {
    const selectedBrandId = this.productForm.get('brandId')?.value;
    const brand = this.brands.find(b => b.brandId === Number(selectedBrandId));
    if (brand) {
      this.productForm.patchValue({ brand: brand.name });
    }
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.mobileService.create(this.productForm.value).subscribe({
      next: () => {
        this.notification.success('Product created successfully');
        this.productForm.reset({ type: 'mobile', simCardSlot: 'Dual', quantity: 1, warranty: 1 });
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
