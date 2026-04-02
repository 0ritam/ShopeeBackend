import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-header">
      <h1>Admin Dashboard</h1>
      <p>Manage your store products, categories, and brands</p>
    </div>

    <div class="admin-grid">
      <a routerLink="/admin/product" class="admin-card card">
        <div class="card-icon">P</div>
        <h3>Manage Products</h3>
        <p>Add or update mobile products</p>
      </a>
      <a routerLink="/admin/category" class="admin-card card">
        <div class="card-icon">C</div>
        <h3>Manage Categories</h3>
        <p>Add or remove product categories</p>
      </a>
      <a routerLink="/admin/brand" class="admin-card card">
        <div class="card-icon">B</div>
        <h3>Manage Brands</h3>
        <p>Add or update mobile brands</p>
      </a>
    </div>
  `,
  styles: [`
    .admin-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    .admin-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 2rem;
      text-decoration: none;
      cursor: pointer;

      .card-icon {
        width: 56px;
        height: 56px;
        border-radius: 14px;
        background: #e94560;
        color: #fff;
        font-size: 1.5rem;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 1rem;
      }

      h3 { font-size: 1.1rem; color: #1a1a2e; margin-bottom: 0.25rem; }
      p { font-size: 0.85rem; color: #888; }
    }
  `]
})
export class AdminDashboardComponent {}
