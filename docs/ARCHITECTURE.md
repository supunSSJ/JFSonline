# System Architecture Overview - JFS Online

JFS Online follows a **Three-Tier Architecture**:

## 1. Presentation Layer
- **Web Frontend**: React-based applications for Customers and Admins.
- **Mobile App**: Flutter-based application for Customers.
- **POS Interface**: Touch-optimized web/desktop interface for rapid billing.

## 2. Application Layer
- **REST API**: Node.js/Express server-side logic.
- Processes requests, manages workflows, and interfaces with third-party services (Payments, Notifications).

## 3. Database Layer
- **Centralized Relational Database**: PostgreSQL.
- Stores users, products, inventory, orders, payments, and logs.
