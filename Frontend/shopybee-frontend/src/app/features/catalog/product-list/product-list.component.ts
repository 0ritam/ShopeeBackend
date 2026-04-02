import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MobileService } from '../../../core/services/mobile.service';
import { CartService } from '../../../core/services/cart.service';
import { AuthStateService } from '../../../core/services/auth-state.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Mobile } from '../../../core/models/mobile.model';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent, LoadingSpinnerComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mobileService = inject(MobileService);
  private cartService = inject(CartService);
  private authState = inject(AuthStateService);
  private notification = inject(NotificationService);

  products: Mobile[] = [];
  brandId = 0;
  categoryId = 0;
  loading = true;

  ngOnInit(): void {
    this.brandId = Number(this.route.snapshot.paramMap.get('brandId'));
    this.categoryId = Number(this.route.snapshot.queryParamMap.get('categoryId')) || 0;
    this.mobileService.getAllByBrandId(this.brandId).subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        if (data.length > 0 && !this.categoryId) {
          this.categoryId = data[0].brandId;
        }
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onAddToCart(product: Mobile): void {
    const user = this.authState.currentUserValue;
    if (!user) {
      this.notification.warning('Please login to add items to cart');
      return;
    }

    this.cartService.addToCart({
      cartId: 0,
      userId: user.id,
      categoryId: this.categoryId,
      brandId: product.brandId,
      productId: product.productId,
      quantity: 1
    }).subscribe();
  }
}
