import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Cart } from '../models/cart.model';
import { CartItem } from '../models/cart-item.model';
import { CartStateService } from './cart-state.service';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private baseUrl = `${environment.apiBaseUrl}/cart`;

  constructor(
    private http: HttpClient,
    private cartState: CartStateService,
    private notification: NotificationService
  ) {}

  loadCart(userId: number): Observable<Cart[]> {
    return this.http.get<Cart[]>(
      `${this.baseUrl}/get-cart-items-by-user-id/${userId}`
    ).pipe(
      tap(items => this.cartState.setCartItems(items))
    );
  }

  addToCart(cart: Cart): Observable<Cart> {
    const optimisticItem = { ...cart, cartId: -Date.now() };
    this.cartState.addItem(optimisticItem);

    return this.http.post<Cart>(`${this.baseUrl}/add-to-cart`, cart).pipe(
      tap(savedCart => {
        this.cartState.removeItem(optimisticItem.cartId);
        this.cartState.addItem(savedCart);
        this.notification.success('Item added to cart');
      }),
      catchError(err => {
        this.cartState.removeItem(optimisticItem.cartId);
        this.notification.error('Failed to add item to cart');
        return throwError(() => err);
      })
    );
  }

  removeFromCart(cartId: number): Observable<string> {
    const removedItem = this.cartState.currentCartItems.find(
      i => i.cartId === cartId
    );
    this.cartState.removeItem(cartId);

    return this.http.delete(`${this.baseUrl}/remove-from-cart/${cartId}`, {
      responseType: 'text'
    }).pipe(
      tap(() => this.notification.success('Item removed from cart')),
      catchError(err => {
        if (removedItem) this.cartState.addItem(removedItem);
        this.notification.error('Failed to remove item');
        return throwError(() => err);
      })
    );
  }

  updateCart(cart: Cart): Observable<Cart> {
    const previousItems = [...this.cartState.currentCartItems];
    this.cartState.updateItemQuantity(cart.cartId, cart.quantity);

    return this.http.put<Cart>(`${this.baseUrl}/update-cart`, cart).pipe(
      catchError(err => {
        this.cartState.setCartItems(previousItems);
        this.notification.error('Failed to update cart');
        return throwError(() => err);
      })
    );
  }

  getCartItem(categoryId: number, brandId: number, productId: number): Observable<CartItem> {
    return this.http.get<CartItem>(
      `${this.baseUrl}/get-cart-item/${categoryId}/${brandId}/${productId}`
    );
  }
}
