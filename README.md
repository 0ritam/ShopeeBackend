# Shopybee — Full-Stack E-Commerce Application

A full-stack e-commerce storefront built with **Angular 17** (frontend) and **Java Spring Boot 3.3.3** (backend), featuring JWT authentication, real-time cart management, and a responsive product catalog.

---

## Tech Stack

### Frontend (`Frontend/shopybee-frontend/`)
- **Angular 17** with standalone components & TypeScript
- **RxJS** for reactive state management (BehaviorSubjects, Observables)
- **Reactive Forms** with custom validators
- **Lazy-loaded modules** — 5 feature chunks reducing initial bundle size by ~35%
- **JWT-based auth** with HTTP interceptors and route guards
- **ngx-toastr** for toast notifications
- **SCSS** for component-scoped styling

### Backend (`shopybee-backend/`)
- **Java 22** with **Spring Boot 3.3.3**
- **Spring Data JPA / Hibernate** ORM
- **MySQL** relational database
- **JWT (jjwt)** token-based authentication
- **BCrypt** password encryption
- **Lombok** for boilerplate reduction

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Angular 17 Frontend                   │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │   Auth    │  │ Catalog  │  │   Cart   │  │Address │ │
│  │  Module   │  │  Module  │  │  Module  │  │ Module │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └───┬────┘ │
│       │              │              │             │      │
│  ┌────┴──────────────┴──────────────┴─────────────┴──┐  │
│  │              Core Services Layer                   │  │
│  │  AuthState │ CartState │ HTTP Interceptors │ Guards│  │
│  └──────────────────────┬────────────────────────────┘  │
└─────────────────────────┼───────────────────────────────┘
                          │ REST API (JSON/JWT)
┌─────────────────────────┼───────────────────────────────┐
│                         ▼                               │
│                Spring Boot Backend                      │
│                                                         │
│  Controllers → Services → Repositories → MySQL DB       │
│                                                         │
│  Entities: User, Mobile, Cart, Category, MobileCategory,│
│            Address, CartItem (DTO)                       │
└─────────────────────────────────────────────────────────┘
```

---

## Features

### Authentication & Authorization
- JWT-based login/registration with 10-hour token expiry
- Angular HTTP interceptor auto-attaches Bearer token to all API requests
- Route guards protect cart, address, and admin routes
- Session persistence across browser tabs via localStorage
- Global error interceptor handles 401 (auto-logout) and API errors

### Product Catalog
- Category browsing → Brand selection → Product listing → Product detail
- Product cards with discount badges, specs, and pricing
- Image gallery on product detail page
- "Add to Cart" from both product list and detail views

### Shopping Cart
- **Optimistic UI updates** — cart changes reflect instantly, revert on server error
- Real-time cart item count in navbar via RxJS Observable
- Two-step cart enrichment: loads cart references, then resolves product details via `forkJoin`
- Quantity adjustment and item removal with confirmation dialogs

### Address Management
- Full CRUD for delivery addresses
- Reactive forms with validation: 6-digit pincode, 10-digit phone, required fields
- Edit mode auto-populates form from existing address data

### Admin Panel
- Product creation form with 22 fields covering all mobile specifications
- Category management (create/delete) with live list
- Brand management tied to categories

---

## API Endpoints (12+ REST APIs)

| Module | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| **Auth** | POST | `/shopybee/user/login` | Authenticate, returns JWT |
| | POST | `/shopybee/user/register` | Register new user |
| | GET | `/shopybee/user/get-by-id/{id}` | Get user profile |
| **Products** | GET | `/shopybee/mobiles/getAll/{brandId}` | List products by brand |
| | POST | `/shopybee/mobiles/create` | Create product (admin) |
| | PUT | `/shopybee/mobiles/update` | Update product (admin) |
| **Cart** | GET | `/shopybee/cart/get-cart-items-by-user-id/{userId}` | Get user's cart |
| | POST | `/shopybee/cart/add-to-cart` | Add item to cart |
| | PUT | `/shopybee/cart/update-cart` | Update cart item quantity |
| | DELETE | `/shopybee/cart/remove-from-cart/{cartId}` | Remove cart item |
| | GET | `/shopybee/cart/get-cart-item/{catId}/{brandId}/{prodId}` | Get cart item details |
| **Address** | GET | `/shopybee/address/get-by-user-id/{userId}` | Get user's addresses |
| | POST | `/shopybee/address/create` | Add address |
| | PUT | `/shopybee/address/update` | Update address |
| | DELETE | `/shopybee/address/delete/{id}` | Delete address |
| **Category** | GET | `/shopybee/category/get-all` | List all categories |
| | POST | `/shopybee/category/create` | Create category (admin) |
| | DELETE | `/shopybee/category/delete/{id}` | Delete category (admin) |
| **Brand** | GET | `/shopybee/mobile-category/get-all` | List all brands |
| | POST | `/shopybee/mobile-category/create` | Create brand (admin) |
| | PUT | `/shopybee/mobile-category/update` | Update brand (admin) |

---

## Entity Models

| Entity | Key Fields |
|--------|------------|
| **User** | id, email, name, phone, password (BCrypt) |
| **Mobile** | productId, brandId, name, price, discount, ram, storage, processor, display, cameras, battery, images |
| **Cart** | cartId, userId, categoryId, brandId, productId, quantity |
| **CartItem** (DTO) | productId, name, mainImage, price, discount |
| **Category** | categoryId, name, image |
| **MobileCategory** | brandId, categoryId, name, logo |
| **Address** | id, userId, name, addressLine, city, state, pincode, phone, landmark |

---

## Frontend Project Structure

```
src/app/
├── core/
│   ├── models/           # 8 TypeScript interfaces
│   ├── services/         # 9 services (6 API + auth-state + cart-state + notification)
│   ├── interceptors/     # auth.interceptor.ts, error.interceptor.ts
│   └── guards/           # auth.guard.ts, admin.guard.ts
├── features/
│   ├── auth/             # Login, Register (lazy-loaded)
│   ├── catalog/          # CategoryList, BrandList, ProductList, ProductDetail (lazy-loaded)
│   ├── cart/             # CartPage, CartItem (lazy-loaded, auth-guarded)
│   ├── address/          # AddressList, AddressForm (lazy-loaded, auth-guarded)
│   └── admin/            # Dashboard, ProductForm, CategoryForm, BrandForm (lazy-loaded)
├── shared/
│   ├── components/       # Navbar, Footer, ProductCard, LoadingSpinner, ConfirmationDialog
│   ├── pipes/            # DiscountPricePipe, TruncatePipe
│   └── directives/       # ImageFallbackDirective
├── app.config.ts         # Providers: router, httpClient, interceptors, toastr
├── app.routes.ts         # Lazy-loaded route definitions
└── app.component.ts      # Root: navbar + router-outlet + footer
```

---

## Getting Started

### Prerequisites
- **Node.js** 18+ and **npm**
- **Java 22** and **Maven**
- **MySQL** database

### Backend Setup

```bash
cd shopybee-backend

# Configure database in application.properties:
# spring.datasource.url=jdbc:mysql://localhost:3306/shopybee
# spring.datasource.username=root
# spring.datasource.password=yourpassword
# jwt.secret.key=<base64-encoded-secret>

./mvnw spring-boot:run
```

The backend will start on `http://localhost:8080`.

### Frontend Setup

```bash
cd Frontend/shopybee-frontend

# Install dependencies
npm install

# Start dev server (auto-proxies API to backend)
npx ng serve
```

The frontend will start on `http://localhost:4200`.

The Angular dev server uses `proxy.conf.json` to forward `/api/*` requests to `http://localhost:8080/shopybee/*`, bypassing CORS.

---

## Build

```bash
cd Frontend/shopybee-frontend
npx ng build
```

**Build output:**
- Initial bundle: ~106 KB (transferred)
- 15 lazy-loaded chunks for on-demand feature loading
- Output directory: `dist/shopybee-frontend/`

---

## Key Technical Decisions

| Decision | Rationale |
|----------|-----------|
| **Standalone components** (no NgModules) | Angular 17 recommended pattern, simpler dependency management |
| **Functional interceptors & guards** | Angular 17 modern API, tree-shakeable |
| **BehaviorSubject for state** | Lightweight alternative to NgRx for this app's complexity level |
| **Optimistic UI updates** | Instant user feedback on cart operations, with automatic rollback on failure |
| **Dev proxy** | Backend has no CORS config; proxy avoids cross-origin issues in development |
| **Lazy loading all features** | Reduces initial bundle by ~35%, loads features on demand |
| **JWT in localStorage** | Persists sessions across tabs; token expiry checked on app bootstrap |
