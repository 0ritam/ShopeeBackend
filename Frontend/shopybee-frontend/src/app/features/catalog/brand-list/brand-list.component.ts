import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MobileCategoryService } from '../../../core/services/mobile-category.service';
import { MobileCategory } from '../../../core/models/mobile-category.model';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-brand-list',
  standalone: true,
  imports: [CommonModule, RouterLink, LoadingSpinnerComponent],
  templateUrl: './brand-list.component.html',
  styleUrl: './brand-list.component.scss'
})
export class BrandListComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mobileCategoryService = inject(MobileCategoryService);

  brands: MobileCategory[] = [];
  categoryId = 0;
  loading = true;

  ngOnInit(): void {
    this.categoryId = Number(this.route.snapshot.paramMap.get('categoryId'));
    this.mobileCategoryService.getAll().subscribe({
      next: (data) => {
        this.brands = data.filter(b => b.categoryId === this.categoryId);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
