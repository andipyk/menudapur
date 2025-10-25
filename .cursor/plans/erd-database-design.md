# ERD Database Design Documentation

## Overview

This document provides a comprehensive Entity Relationship Diagram (ERD) design for the MenuDapur restaurant management system. The system is built with Laravel + Inertia.js + React and supports multi-business restaurant operations with features for menu management, order processing, stock tracking, user management, and sales reporting.

## Current State Analysis

### Identified Entities from Frontend Analysis

Based on the analysis of the existing frontend code and mock data, the following entities have been identified:

1. **Users** - Staff management with roles (Admin, Manager, Chef, Waiter)
2. **Businesses** - Multi-business support for restaurants/warungs
3. **Categories** - Menu item categories with icons and colors
4. **Menu Items** - Food/drink items with pricing and availability
5. **Menu Stock** - Daily quota and inventory tracking
6. **Visibility Schedule** - Scheduled menu availability by date
7. **Orders** - Customer orders with status tracking
8. **Order Items** - Individual items within orders
9. **Sales Transactions** - Transaction history for reporting

### Current Database Migrations

The system currently has these tables:
- `users` - with 2FA support
- `password_reset_tokens`
- `sessions`
- `cache`, `jobs`

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USERS {
        bigint id PK
        string name
        string email UK
        timestamp email_verified_at
        string password
        string remember_token
        enum role
        bigint business_id FK
        boolean two_factor_enabled
        string two_factor_secret
        text two_factor_recovery_codes
        timestamp two_factor_confirmed_at
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    BUSINESSES {
        bigint id PK
        string slug UK
        string name
        text description
        string logo
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    CATEGORIES {
        bigint id PK
        string name
        string icon
        string color
        bigint business_id FK
        int menu_count
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    MENU_ITEMS {
        bigint id PK
        string name
        text description
        decimal price
        bigint category_id FK
        boolean is_best_seller
        boolean is_visible
        enum availability_type
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    MENU_STOCKS {
        bigint id PK
        bigint menu_id FK
        date date
        int daily_quota
        int sold_count
        int remaining_count
        boolean is_sold_out
        boolean auto_close_enabled
        timestamp created_at
        timestamp updated_at
    }

    VISIBILITY_SCHEDULES {
        bigint id PK
        bigint menu_id FK
        date date
        boolean is_visible
        timestamp created_at
        timestamp updated_at
    }

    ORDERS {
        bigint id PK
        string order_id UK
        string customer_name
        string customer_phone
        enum status
        decimal total_amount
        text notes
        bigint business_id FK
        timestamp order_time
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    ORDER_ITEMS {
        bigint id PK
        bigint order_id FK
        bigint menu_id FK
        string menu_name
        int quantity
        decimal price
        decimal total
        timestamp created_at
        timestamp updated_at
    }

    SALES_TRANSACTIONS {
        bigint id PK
        bigint menu_item_id FK
        string menu_item_name
        string category
        int quantity
        decimal price
        decimal total
        date date
        bigint business_id FK
        timestamp created_at
        timestamp updated_at
    }

    %% Relationships
    BUSINESSES ||--o{ USERS : "employs"
    BUSINESSES ||--o{ CATEGORIES : "has"
    BUSINESSES ||--o{ ORDERS : "receives"
    BUSINESSES ||--o{ SALES_TRANSACTIONS : "generates"
    
    CATEGORIES ||--o{ MENU_ITEMS : "contains"
    
    MENU_ITEMS ||--o{ MENU_STOCKS : "tracks"
    MENU_ITEMS ||--o{ VISIBILITY_SCHEDULES : "schedules"
    MENU_ITEMS ||--o{ ORDER_ITEMS : "ordered_in"
    MENU_ITEMS ||--o{ SALES_TRANSACTIONS : "sold_in"
    
    ORDERS ||--o{ ORDER_ITEMS : "contains"
```

## 2. Use Case Flowcharts

### A. Customer Order Flow (Use Case: Customer Places Order)

```mermaid
flowchart TD
    A[Customer visits store] --> B[Browse menu by category]
    B --> C[Search menu items]
    C --> D[View menu item details]
    D --> E[Add item to cart]
    E --> F{Cart has items?}
    F -->|No| C
    F -->|Yes| G[View cart]
    G --> H[Proceed to checkout]
    H --> I[Enter customer details]
    I --> J[System validates stock]
    J --> K{Stock available?}
    K -->|No| L[Show stock error]
    L --> M[Update cart]
    M --> G
    K -->|Yes| N[Create order - Pending]
    N --> O[Deduct stock]
    O --> P[Send confirmation]
    P --> Q[Order placed successfully]
```

### B. Admin/Staff Order Management Flow (Use Case: Process Customer Order)

```mermaid
flowchart TD
    A[Staff views dashboard] --> B[View pending orders]
    B --> C[Select order to process]
    C --> D[Review order details]
    D --> E[Check stock availability]
    E --> F{Stock sufficient?}
    F -->|No| G[Notify customer]
    G --> H{Customer response}
    H -->|Cancel| I[Cancel order]
    H -->|Wait| J[Wait for stock]
    I --> K[Restore stock]
    J --> E
    F -->|Yes| L[Confirm order]
    L --> M[Update status: Confirmed]
    M --> N[Deduct stock]
    N --> O[Prepare order]
    O --> P[Update status: Completed]
    P --> Q[Order fulfilled]
```

### C. Menu Management Flow (Use Case: Admin Manages Menu Items)

```mermaid
flowchart TD
    A[Admin accesses menu management] --> B{Action type?}
    B -->|Create| C[Create new menu item]
    B -->|Edit| D[Select existing menu item]
    B -->|Delete| E[Select menu to delete]
    B -->|Schedule| F[Select menu for scheduling]
    
    C --> G[Enter menu details]
    G --> H[Set price and category]
    H --> I[Configure availability type]
    I --> J{Availability type?}
    J -->|Always| K[Set visibility]
    J -->|Scheduled| L[Configure date schedule]
    J -->|Hidden| M[Mark as hidden]
    
    K --> N[Set stock quota]
    L --> N
    M --> N
    N --> O[Publish menu item]
    O --> P[Menu item created]
    
    D --> Q[Update menu details]
    Q --> R[Save changes]
    R --> S[Menu item updated]
    
    E --> T[Confirm deletion]
    T --> U[Soft delete menu]
    U --> V[Menu item deleted]
    
    F --> W[Configure visibility schedule]
    W --> X[Set dates and visibility]
    X --> Y[Save schedule]
    Y --> Z[Schedule configured]
```

### D. Stock Management Flow (Use Case: Daily Stock Tracking)

```mermaid
flowchart TD
    A[Admin sets daily quota] --> B[System creates stock entry]
    B --> C[Customer places order]
    C --> D[System validates stock]
    D --> E{Stock available?}
    E -->|Yes| F[Deduct from remaining count]
    E -->|No| G{Auto-close enabled?}
    G -->|Yes| H[Mark as sold out]
    G -->|No| I[Show out of stock]
    F --> J{Stock <= 20%?}
    J -->|Yes| K[Show Low Stock warning]
    J -->|No| L[Continue normal operation]
    H --> M[Menu item unavailable]
    I --> M
    K --> L
    L --> N[End of day]
    M --> N
    N --> O[Daily reset process]
    O --> P[Create new stock entry]
    P --> Q[Reset counters]
    Q --> R[New day begins]
```

### E. User & Role Management Flow (Use Case: Admin Manages Staff)

```mermaid
flowchart TD
    A[Admin accesses user management] --> B{Action type?}
    B -->|Create| C[Create new user]
    B -->|Edit| D[Select user to edit]
    B -->|Delete| E[Select user to delete]
    
    C --> F[Enter user details]
    F --> G[Set email and password]
    G --> H[Assign role]
    H --> I{Role assigned?}
    I -->|Admin| J[Full system access]
    I -->|Manager| K[Business management]
    I -->|Chef| L[Menu and order access]
    I -->|Waiter| M[Order processing only]
    
    J --> N[Assign to business]
    K --> N
    L --> N
    M --> N
    N --> O[Send credentials to user]
    O --> P[User receives email]
    P --> Q[First login]
    Q --> R{2FA enabled?}
    R -->|Yes| S[Setup 2FA]
    R -->|No| T[Direct access]
    S --> U[User configured]
    T --> U
    
    D --> V[Update user details]
    V --> W[Modify role if needed]
    W --> X[Save changes]
    X --> Y[User updated]
    
    E --> Z[Confirm deletion]
    Z --> AA[Soft delete user]
    AA --> BB[User removed]
```

### F. Business Owner Dashboard Flow (Use Case: View Sales Report)

```mermaid
flowchart TD
    A[Owner accesses dashboard] --> B[Select report period]
    B --> C{Period selected?}
    C -->|Today| D[Filter today's data]
    C -->|This Week| E[Filter week's data]
    C -->|This Month| F[Filter month's data]
    
    D --> G[Aggregate sales transactions]
    E --> G
    F --> G
    
    G --> H[Calculate metrics]
    H --> I[Total sales amount]
    H --> J[Total order count]
    H --> K[Average order value]
    H --> L[Best selling items]
    
    I --> M[Display summary cards]
    J --> M
    K --> M
    L --> N[Sort by quantity/revenue]
    N --> O[Show top performers]
    
    M --> P[Generate report]
    O --> P
    P --> Q{Report format?}
    Q -->|PDF| R[Generate PDF report]
    Q -->|Excel| S[Generate Excel report]
    
    R --> T[Download PDF]
    S --> U[Download Excel]
    T --> V[Report completed]
    U --> V
```

### G. Menu Visibility Schedule Flow (Use Case: Schedule Menu Availability)

```mermaid
flowchart TD
    A[Admin selects menu item] --> B[Choose availability type]
    B --> C{Availability type?}
    C -->|Always| D[Set always visible]
    C -->|Scheduled| E[Configure schedule]
    C -->|Hidden| F[Mark as hidden]
    
    D --> G[Save configuration]
    
    E --> H[Select date range]
    H --> I[Set visibility per date]
    I --> J[Configure daily schedule]
    J --> K[Save schedule]
    
    F --> L[Mark as hidden]
    L --> M[Save configuration]
    
    G --> N[Schedule saved]
    K --> N
    M --> N
    
    N --> O[System checks schedule daily]
    O --> P[Auto-show/hide menu items]
    P --> Q[Customer views menu]
    Q --> R[Only available items shown]
```

### H. Authentication & Authorization Flow (Use Case: User Login)

```mermaid
flowchart TD
    A[User enters credentials] --> B[System validates email/password]
    B --> C{Credentials valid?}
    C -->|No| D[Show error message]
    D --> E[Return to login form]
    
    C -->|Yes| F{2FA enabled?}
    F -->|No| G[Create user session]
    F -->|Yes| H[Send 2FA code]
    
    H --> I[User enters 2FA code]
    I --> J{Code valid?}
    J -->|No| K[Show 2FA error]
    K --> I
    J -->|Yes| L[Verify 2FA]
    L --> G
    
    G --> M[Check user role]
    M --> N{Role check}
    N -->|Admin| O[Full system access]
    N -->|Manager| P[Business management access]
    N -->|Chef| Q[Menu and order access]
    N -->|Waiter| R[Order processing access]
    
    O --> S[Redirect to dashboard]
    P --> S
    Q --> S
    R --> S
    
    S --> T[Apply role-based permissions]
    T --> U[User logged in successfully]
```

## 3. Database Migration Structure

### Existing Tables (Current State)

#### users table
```sql
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    email_verified_at TIMESTAMP NULL,
    password VARCHAR(255) NOT NULL,
    remember_token VARCHAR(100) NULL,
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret TEXT NULL,
    two_factor_recovery_codes TEXT NULL,
    two_factor_confirmed_at TIMESTAMP NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);
```

#### password_reset_tokens table
```sql
CREATE TABLE password_reset_tokens (
    email VARCHAR(255) PRIMARY KEY,
    token VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NULL
);
```

#### sessions table
```sql
CREATE TABLE sessions (
    id VARCHAR(255) PRIMARY KEY,
    user_id BIGINT UNSIGNED NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    payload LONGTEXT NOT NULL,
    last_activity INT NOT NULL,
    INDEX user_id (user_id),
    INDEX last_activity (last_activity)
);
```

### Proposed New Tables

#### 1. businesses table
```sql
CREATE TABLE businesses (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT NULL,
    logo VARCHAR(255) NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    deleted_at TIMESTAMP NULL,
    INDEX slug (slug)
);
```

#### 2. categories table
```sql
CREATE TABLE categories (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    icon VARCHAR(255) NOT NULL,
    color VARCHAR(255) NOT NULL,
    business_id BIGINT UNSIGNED NOT NULL,
    menu_count INT DEFAULT 0,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
    INDEX business_id (business_id)
);
```

#### 3. menu_items table
```sql
CREATE TABLE menu_items (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category_id BIGINT UNSIGNED NOT NULL,
    is_best_seller BOOLEAN DEFAULT FALSE,
    is_visible BOOLEAN DEFAULT TRUE,
    availability_type ENUM('always', 'scheduled', 'hidden') DEFAULT 'always',
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX category_id (category_id),
    INDEX availability_type (availability_type),
    INDEX is_visible (is_visible)
);
```

#### 4. menu_stocks table
```sql
CREATE TABLE menu_stocks (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    menu_id BIGINT UNSIGNED NOT NULL,
    date DATE NOT NULL,
    daily_quota INT NOT NULL DEFAULT 0,
    sold_count INT NOT NULL DEFAULT 0,
    remaining_count INT NOT NULL DEFAULT 0,
    is_sold_out BOOLEAN DEFAULT FALSE,
    auto_close_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (menu_id) REFERENCES menu_items(id) ON DELETE CASCADE,
    UNIQUE KEY unique_menu_date (menu_id, date),
    INDEX menu_id (menu_id),
    INDEX date (date),
    INDEX is_sold_out (is_sold_out)
);
```

#### 5. visibility_schedules table
```sql
CREATE TABLE visibility_schedules (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    menu_id BIGINT UNSIGNED NOT NULL,
    date DATE NOT NULL,
    is_visible BOOLEAN NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (menu_id) REFERENCES menu_items(id) ON DELETE CASCADE,
    UNIQUE KEY unique_menu_date (menu_id, date),
    INDEX menu_id (menu_id),
    INDEX date (date),
    INDEX is_visible (is_visible)
);
```

#### 6. orders table
```sql
CREATE TABLE orders (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(255) UNIQUE NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(255) NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    total_amount DECIMAL(10,2) NOT NULL,
    notes TEXT NULL,
    business_id BIGINT UNSIGNED NOT NULL,
    order_time TIMESTAMP NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
    INDEX order_id (order_id),
    INDEX status (status),
    INDEX business_id (business_id),
    INDEX order_time (order_time)
);
```

#### 7. order_items table
```sql
CREATE TABLE order_items (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT UNSIGNED NOT NULL,
    menu_id BIGINT UNSIGNED NOT NULL,
    menu_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_id) REFERENCES menu_items(id) ON DELETE RESTRICT,
    INDEX order_id (order_id),
    INDEX menu_id (menu_id)
);
```

#### 8. sales_transactions table
```sql
CREATE TABLE sales_transactions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    menu_item_id BIGINT UNSIGNED NOT NULL,
    menu_item_name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    date DATE NOT NULL,
    business_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE RESTRICT,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
    INDEX menu_item_id (menu_item_id),
    INDEX business_id (business_id),
    INDEX date (date),
    INDEX category (category)
);
```

### Modifications to Existing Tables

#### Add role and business_id to users table
```sql
ALTER TABLE users 
ADD COLUMN role ENUM('admin', 'manager', 'chef', 'waiter') NOT NULL DEFAULT 'waiter',
ADD COLUMN business_id BIGINT UNSIGNED NULL,
ADD FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE SET NULL,
ADD INDEX role (role),
ADD INDEX business_id (business_id);
```

## 4. Technical Implementation Details

### Naming Conventions
- **Tables**: Snake_case (e.g., `menu_items`, `order_items`)
- **Columns**: Snake_case (e.g., `created_at`, `business_id`)
- **Foreign Keys**: `{table}_id` format
- **Timestamps**: `created_at`, `updated_at`, `deleted_at` (for soft deletes)

### Data Types
- **IDs**: `BIGINT UNSIGNED AUTO_INCREMENT`
- **Strings**: `VARCHAR(255)` for names, `TEXT` for descriptions
- **Prices**: `DECIMAL(10,2)` for monetary values
- **Booleans**: `BOOLEAN` or `TINYINT(1)`
- **Dates**: `DATE` for dates, `TIMESTAMP` for datetime
- **Enums**: `ENUM` for status fields and categories

### Indexes and Constraints
- **Primary Keys**: All tables have auto-incrementing primary keys
- **Foreign Keys**: Proper constraints with appropriate `ON DELETE` actions
- **Unique Indexes**: Email, slug, order_id, and composite unique keys
- **Performance Indexes**: On frequently queried columns (status, dates, foreign keys)

### Soft Deletes
Tables that support soft deletes:
- `businesses`
- `categories` 
- `menu_items`
- `orders`

### Multi-tenancy Support
- `business_id` foreign key in relevant tables
- Users can be assigned to specific businesses
- Data isolation between businesses

## 5. Migration Files Structure

### Laravel Migration Files to Create

1. `2024_01_01_000001_create_businesses_table.php`
2. `2024_01_01_000002_create_categories_table.php`
3. `2024_01_01_000003_create_menu_items_table.php`
4. `2024_01_01_000004_create_menu_stocks_table.php`
5. `2024_01_01_000005_create_visibility_schedules_table.php`
6. `2024_01_01_000006_create_orders_table.php`
7. `2024_01_01_000007_create_order_items_table.php`
8. `2024_01_01_000008_create_sales_transactions_table.php`
9. `2024_01_01_000009_add_role_and_business_to_users_table.php`

## 6. Model Relationships (Laravel Eloquent)

### Business Model
```php
class Business extends Model
{
    protected $fillable = ['slug', 'name', 'description', 'logo'];
    
    public function users()
    {
        return $this->hasMany(User::class);
    }
    
    public function categories()
    {
        return $this->hasMany(Category::class);
    }
    
    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
```

### Category Model
```php
class Category extends Model
{
    protected $fillable = ['name', 'icon', 'color', 'business_id'];
    
    public function business()
    {
        return $this->belongsTo(Business::class);
    }
    
    public function menuItems()
    {
        return $this->hasMany(MenuItem::class);
    }
}
```

### MenuItem Model
```php
class MenuItem extends Model
{
    protected $fillable = [
        'name', 'description', 'price', 'category_id', 
        'is_best_seller', 'is_visible', 'availability_type'
    ];
    
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
    
    public function stocks()
    {
        return $this->hasMany(MenuStock::class);
    }
    
    public function visibilitySchedules()
    {
        return $this->hasMany(VisibilitySchedule::class);
    }
    
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}
```

## 7. Conclusion

This ERD design provides a comprehensive foundation for the MenuDapur restaurant management system. The design supports:

- **Multi-business operations** with proper data isolation
- **Flexible menu management** with scheduling and stock tracking
- **Complete order lifecycle** from placement to completion
- **Role-based access control** for different staff types
- **Sales analytics** and reporting capabilities
- **Scalable architecture** with proper indexing and constraints

The use case flowcharts provide clear guidance for implementing the business logic, while the database schema ensures data integrity and performance optimization.
