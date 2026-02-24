# **App Name**: DealFlow Workspace

## Core Features:

- Secure Authentication & User Roles: Robust Firebase Authentication with role-based access control (Admin, Agent/Staff/Coordinator) to manage system permissions, with user profiles stored in Firestore.
- Transaction & Property Management: Full CRUD functionality for comprehensive transaction, property, and contract records, capturing all essential data and statuses within the Firestore database.
- GoHighLevel Contact & Participant Integration: Seamlessly pull contact information from GoHighLevel, enabling users to assign specific roles (Buyer, Seller, Agent, etc.) as participants within transactions and store GHL Contact IDs for reference.
- Intelligent Task & Deadline Workflow Tool: An AI-powered tool that automatically generates structured task checklists from templates, recalculates task due dates dynamically based on changes to critical transaction dates, and provides proactive visual warnings for impending or overdue deadlines.
- Integrated Document Management: Facilitate secure uploading, categorization, and storage of essential documents (contracts, disclosures) via Firebase Storage, directly linking them to relevant transactions.
- Dynamic Email Communication System: Access predefined email templates that support role-based recipient selection and dynamic variable injection, with sending capabilities powered by the GoHighLevel API.
- Real-time Activity Timeline: A chronological log for each transaction, tracking all significant events including emails sent, task updates, notes, and system actions, ensuring a clear audit trail.

## Style Guidelines:

- Primary action color: A professional and trustworthy medium-blue (#2E6BC0), suitable for buttons, interactive elements, and key branding highlights.
- Background color: A very light, desaturated blue-gray (#EBEEF2) to create a clean, expansive canvas with minimal visual noise, enhancing readability.
- Accent color: A vibrant yet clean aqua (#26BCD7), used sparingly to draw attention to critical information, new notifications, or secondary calls-to-action, creating visual contrast.
- Headline and body font: 'Inter', a modern, neutral, and highly readable sans-serif, ensuring clear presentation of all information in a professional SaaS environment.
- Utilize a set of modern, minimalist line-art icons that maintain consistency across the application, conveying actions and information clearly without visual clutter. Prefer vector icons for scalability.
- Employ a grid-based, modular layout featuring clean whitespace and well-defined panels and cards. Information is presented logically, minimizing clutter and guiding user focus.
- Subtle, smooth transition animations for state changes (e.g., modals appearing, panels expanding, task completion) to enhance user experience without causing distraction or delays.