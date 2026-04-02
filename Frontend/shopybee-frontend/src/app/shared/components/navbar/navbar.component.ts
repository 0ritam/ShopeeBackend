import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthStateService } from '../../../core/services/auth-state.service';
import { CartStateService } from '../../../core/services/cart-state.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private authState = inject(AuthStateService);
  private cartState = inject(CartStateService);

  currentUser$ = this.authState.currentUser$;
  isAuthenticated$ = this.authState.isAuthenticated$;
  cartCount$ = this.cartState.cartCount$;

  menuOpen = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  logout(): void {
    this.authState.logout();
    this.cartState.clearCart();
  }
}
