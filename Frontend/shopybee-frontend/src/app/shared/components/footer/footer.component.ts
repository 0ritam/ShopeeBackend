import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-container">
        <p>&copy; 2024 Shopybee. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a1a2e;
      color: #999;
      text-align: center;
      padding: 1.5rem;
      margin-top: auto;
      font-size: 0.85rem;
    }
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
    }
  `]
})
export class FooterComponent {}
