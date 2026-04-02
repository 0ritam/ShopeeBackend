import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MobileService } from '../../../core/services/mobile.service';
import { CartService } from '../../../core/services/cart.service';
import { AuthStateService } from '../../../core/services/auth-state.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Mobile } from '../../../core/models/mobile.model';
import { DiscountPricePipe } from '../../../shared/pipes/discount-price.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, DiscountPricePipe, LoadingSpinnerComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mobileService = inject(MobileService);
  private cartService = inject(CartService);
  private authState = inject(AuthStateService);
  private notification = inject(NotificationService);

  product: Mobile | null = null;
  imageList: string[] = [];
  selectedImage = '';
  categoryId = 0;
  brandId = 0;
  quantity = 1;
  loading = true;

  ngOnInit(): void {
    this.categoryId = Number(this.route.snapshot.paramMap.get('categoryId'));
    this.brandId = Number(this.route.snapshot.paramMap.get('brandId'));
    const productId = Number(this.route.snapshot.paramMap.get('productId'));

    this.mobileService.getAllByBrandId(this.brandId).subscribe({
      next: (products) => {
        this.product = products.find(p => p.productId === productId) || null;
        if (this.product) {
          this.imageList = this.product.images
            ? this.product.images.split(',').map(img => img.trim()).filter(Boolean)
            : [];
          if (this.product.mainImage) {
            this.imageList = [this.product.mainImage, ...this.imageList.filter(i => i !== this.product!.mainImage)];
          }
          this.selectedImage = this.imageList[0] || this.product.mainImage;
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  selectImage(img: string): void {
    this.selectedImage = img;
  }

  changeQuantity(delta: number): void {
    const newQty = this.quantity + delta;
    if (newQty >= 1 && newQty <= (this.product?.quantity || 10)) {
      this.quantity = newQty;
    }
  }

  addToCart(): void {
    if (!this.product) return;

    const user = this.authState.currentUserValue;
    if (!user) {
      this.notification.warning('Please login to add items to cart');
      return;
    }

    this.cartService.addToCart({
      cartId: 0,
      userId: user.id,
      categoryId: this.categoryId,
      brandId: this.brandId,
      productId: this.product.productId,
      quantity: this.quantity
    }).subscribe();
  }
}
