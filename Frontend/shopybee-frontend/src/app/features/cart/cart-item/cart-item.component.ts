import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnrichedCartItem } from '../../../core/services/cart-state.service';
import { DiscountPricePipe } from '../../../shared/pipes/discount-price.pipe';
import { ConfirmationDialogComponent } from '../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CommonModule, DiscountPricePipe, ConfirmationDialogComponent],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss'
})
export class CartItemComponent {
  @Input({ required: true }) enrichedItem!: EnrichedCartItem;
  @Output() quantityChanged = new EventEmitter<number>();
  @Output() removed = new EventEmitter<void>();

  showConfirmDialog = false;

  get itemTotal(): number {
    if (!this.enrichedItem.detail) return 0;
    const price = this.enrichedItem.detail.price -
      (this.enrichedItem.detail.price * this.enrichedItem.detail.discount / 100);
    return price * this.enrichedItem.cart.quantity;
  }

  changeQuantity(delta: number): void {
    const newQty = this.enrichedItem.cart.quantity + delta;
    if (newQty >= 1) {
      this.quantityChanged.emit(newQty);
    }
  }

  confirmRemove(): void {
    this.showConfirmDialog = true;
  }

  onConfirmRemove(): void {
    this.showConfirmDialog = false;
    this.removed.emit();
  }

  onCancelRemove(): void {
    this.showConfirmDialog = false;
  }
}
