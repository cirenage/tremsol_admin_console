# **App Name**: Agape Admin Console

## Core Features:

- Secure Authentication & Access Control: Manages user login via Firebase email/password, maintains persistent sessions, and protects admin routes. Implements role-based access using Firestore user documents (`allowedMenus`) to dynamically control menu visibility and feature access.
- Centralized Dashboard Overview: Provides an at-a-glance summary of key operational metrics, including total users, products, and orders. Features recent orders, inventory summaries, and quick action cards, pulling data from Firestore.
- Product & Catalog Management: Enables comprehensive CRUD (Create, Read, Update, Delete) operations for products. Supports dynamic categorization (categories, subcategories, states) from Firestore and handles multi-image/video uploads to Firebase Storage, with previews and progress tracking.
- Order Fulfillment & Tracking: Allows administrators to view, search, and filter orders by various criteria. Facilitates updating order statuses and marking payments as confirmed, with confirmation dialogs to prevent errors, all managed within Firestore.
- User & Permissions Management: Provides tools to browse, search, and filter users. Administrators can view user details, enable/disable accounts, and manage administrative permissions by modifying `allowedMenus` within user documents in Firestore.
- Dynamic Report Generation & Export: Generates various operational reports (e.g., users, orders, inventory) with customizable date filters, summary cards, and tabular data. Includes functionality to export reports to CSV format.
- AI Product Description Tool: Assists administrators by generating compelling product descriptions using generative AI, leveraging existing product names, categories, and attributes to enhance content quality and efficiency.

## Style Guidelines:

- Primary Color: A sophisticated navy blue (#1E1F78) for a professional and modern feel, providing strong contrast against light backgrounds.
- Background Color: A very light, clean blue-gray (#F6F6F9) to ensure readability and maintain a pristine 'clean white background' aesthetic.
- Accent Color: A vibrant sky blue (#31C1F6) for highlights, interactive elements, and to provide a refreshing, modern contrast to the primary navy blue.
- All text: 'Inter' (sans-serif) for its modern, neutral, and highly readable characteristics, suitable for both headlines and detailed content in a data-rich environment.
- Utilize Lucide React icons throughout the interface to provide crisp, scalable vector icons that enhance user experience without clutter.
- Clean and professional layout featuring a collapsible desktop sidebar, a sticky top bar, and mobile drawer navigation for optimal responsiveness. Interface elements like cards and forms will feature rounded corners and subtle soft shadows, with no horizontal scrolling, ensuring a polished user experience.
- Incorporate loading skeletons for data fetching, toast messages for success/error notifications, and smooth, subtle transitions for interactive elements and state changes to provide a responsive and feedback-rich user experience.