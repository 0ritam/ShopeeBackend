import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Mobile } from '../../../core/models/mobile.model';
import { DiscountPricePipe } from '../../pipes/discount-price.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, DiscountPricePipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Mobile;
  @Input() categoryId = 0;
  @Input() showAddToCart = true;
  @Output() addToCart = new EventEmitter<Mobile>();

  onAddToCart(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.addToCart.emit(this.product);
  }
}
