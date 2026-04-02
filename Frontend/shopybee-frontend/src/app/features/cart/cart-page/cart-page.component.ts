import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { CartService } from '../../../core/services/cart.service';
import { CartStateService, EnrichedCartItem } from '../../../core/services/cart-state.service';
import { AuthStateService } from '../../../core/services/auth-state.service';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { DiscountPricePipe } from '../../../shared/pipes/discount-price.pipe';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterLink, CartItemComponent, LoadingSpinnerComponent, DiscountPricePipe],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent implements OnInit {
  private cartService = inject(CartService);
  private cartState = inject(CartStateService);
  private authState = inject(AuthStateService);

  enrichedItems: EnrichedCartItem[] = [];
  loading = true;
  cartTotal = 0;

  ngOnInit(): void {
    const user = this.authState.currentUserValue;
    if (!user) return;

    this.cartService.loadCart(user.id).pipe(
      switchMap(cartItems => {
        if (cartItems.length === 0) return of([]);
        const details$ = cartItems.map(item =>
          this.cartService.getCartItem(item.categoryId, item.brandId, item.productId).pipe(
            map(detail => {
              this.cartState.setCartDetail(item.productId, detail);
              return { cart: item, detail } as EnrichedCartItem;
            }),
            catchError(() => of({ cart: item, detail: null } as EnrichedCartItem))
          )
        );
        return forkJoin(details$);
      })
    ).subscribe({
      next: (items) => {
        this.enrichedItems = items;
        this.calculateTotal();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  calculateTotal(): void {
    this.cartTotal = this.enrichedItems.reduce((sum, item) => {
      if (!item.detail) return sum;
      const price = item.detail.price - (item.detail.price * item.detail.discount / 100);
      return sum + (price * item.cart.quantity);
    }, 0);
  }

  onQuantityChanged(item: EnrichedCartItem, newQuantity: number): void {
    const updatedCart = { ...item.cart, quantity: newQuantity };
    this.cartService.updateCart(updatedCart).subscribe({
      next: () => {
        item.cart.quantity = newQuantity;
        this.calculateTotal();
      }
    });
  }

  onItemRemoved(item: EnrichedCartItem): void {
    this.cartService.removeFromCart(item.cart.cartId).subscribe({
      next: () => {
        this.enrichedItems = this.enrichedItems.filter(i => i.cart.cartId !== item.cart.cartId);
        this.calculateTotal();
      }
    });
  }
}
