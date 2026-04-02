import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Cart } from '../models/cart.model';
import { CartItem } from '../models/cart-item.model';

export interface EnrichedCartItem {
  cart: Cart;
  detail: CartItem | null;
}

@Injectable({ providedIn: 'root' })
export class CartStateService {
  private cartItemsSubject = new BehaviorSubject<Cart[]>([]);
  private cartDetailsMap = new Map<number, CartItem>();

  cartItems$: Observable<Cart[]> = this.cartItemsSubject.asObservable();

  cartCount$: Observable<number> = this.cartItems$.pipe(
    map(items => items.reduce((sum, item) => sum + item.quantity, 0))
  );

  get currentCartItems(): Cart[] {
    return this.cartItemsSubject.value;
  }

  setCartItems(items: Cart[]): void {
    this.cartItemsSubject.next(items);
  }

  addItem(item: Cart): void {
    const current = [...this.cartItemsSubject.value, item];
    this.cartItemsSubject.next(current);
  }

  removeItem(cartId: number): void {
    const filtered = this.cartItemsSubject.value.filter(i => i.cartId !== cartId);
    this.cartItemsSubject.next(filtered);
  }

  updateItemQuantity(cartId: number, quantity: number): void {
    const updated = this.cartItemsSubject.value.map(i =>
      i.cartId === cartId ? { ...i, quantity } : i
    );
    this.cartItemsSubject.next(updated);
  }

  setCartDetail(productId: number, detail: CartItem): void {
    this.cartDetailsMap.set(productId, detail);
  }

  getCartDetail(productId: number): CartItem | undefined {
    return this.cartDetailsMap.get(productId);
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.cartDetailsMap.clear();
  }
}
