# 🛍️ Next Store - Modern E-Commerce Platform

![Next.js](https://img.shields.io/badge/next.js-16.1.1-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/react-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![SQLite](https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white)

A feature-rich, full-stack e-commerce application built with the latest web technologies. Features a persistent shopping cart, role-based authentication (Admin vs Customer), and a comprehensive admin dashboard for managing products and users.

## ✨ Features

### 👤 User Experience (Customer)
- **Responsive Design**: Beautiful, mobile-first UI with smooth animations.
- **Product Browsing**: Filter by categories, search, and view product details.
- **Shopping Cart**: Persistent cart with real-time updates (Add, Remove, Update Quantity).
- **Authentication**: Secure Login & Register flow via Profile Popup (No redirects needed!).
- **User Profile**: Manage profile details and view order history.

### 🛡️ Admin Dashboard
- **Product Management**: Add, Edit, and Delete products easily using a modern UI.
- **User Management**: View registered users and manage access (Delete users).
- **Secure Access**: Protected routes ensuring only Admins can access the dashboard.
- **Analytics**: Quick view of total products and registered users (Coming Soon).

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/) & [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Database**: [SQLite](https://www.sqlite.org/index.html) (via `better-sqlite3`)

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js 18+ installed

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/next-store.git
    cd next-store
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open the app**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🔑 Default Accounts (For Testing)

To test the role-based features immediately:

| Role      | Email             | Password  |
| :-------- | :---------------- | :-------- |
| **Admin** | `admin@store.com` | `admin123`|
| **User**  | `user@store.com`  | `user123` |

*(Note: These accounts are created automatically if using the seed script, otherwise register a new one)*

## 📂 Project Structure

```
├── app/                  # Next.js App Router Pages
│   ├── admin/            # Protected Admin Dashboard
│   ├── api/              # API Routes
│   └── page.tsx          # Home Page
├── components/           # Reusable UI Components
│   ├── ui/               # shadcn/ui primitives
│   ├── Navbar.tsx        # Main Navigation
│   └── ...
├── lib/                  # Utilities & Server Actions
│   ├── actions.ts        # Server Actions (Auth, Cart, CRUD)
│   └── db.ts             # Database Connection & Schema
└── public/               # Static Assets
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
