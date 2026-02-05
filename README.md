# UserFlow - Extensible User Management System

A production-grade, extensible React CRUD application designed for managing user data. Built with React (Vite), CSS Variables (Premium Design), and Config-Driven Forms.

#Deployed link:

* https://deltasigmaventures.vercel.app/

## 🚀 Key Features

*   **Config-Driven Architecture**: Add new fields by updating a single configuration file. No UI code changes needed.
*   **Premium UI**: Custom "Glassmorphism" design using semantic CSS variables.
*   **Full CRUD**: Create, Read, Update, Delete users.
*   **Form Validation**: Schema-based validation using `react-hook-form`.
*   **Responsive**: Optimized for all device sizes.
*   **Mock Backend**: Integrated `json-server` for realistic API interactions.

## 🛠️ Setup Instructions

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Application**
    Runs both the React client and the Mock API server concurrently.
    ```bash
    npm run dev
    ```

3.  **Access**
    *   App: [http://localhost:5173](http://localhost:5173)
    *   API: [http://localhost:3001/users](http://localhost:3001/users)

## 🧩 How to Add New Fields (Extensibility)

The core strength of this application is its extensibility. You can add fields like "Date of Birth" or "Address" without touching the core component logic.

1.  Open `src/config/fields.js`.
2.  Add a new object to the `fields` array.

**Example: Adding a Job Title**

```javascript
/* src/config/fields.js */
export const fields = [
  // ... existing fields
  { 
    name: 'jobTitle', 
    label: 'Job Title', 
    type: 'text', 
    required: false, 
    placeholder: 'Software Engineer' 
  }
];
```

**That's it!** The new field will automatically appear in:
*   The **Create User** form (with validation)
*   The **Edit User** form
*   The **User List** table column

## 📐 Architecture Decisions

*   **Vite**: For lightning-fast development server and build.
*   **React Hook Form**: chosen for performance and easy integration with dynamic schema validation.
*   **Vanilla CSS + Variables**: To demonstrate strong CSS fundamentals and creating a system from scratch without relying on heavy frameworks like Bootstrap, ensuring a unique "Premium" look.
*   **JSON Server**: To simulate a real REST API with zero boilerplate.

## 📂 Project Structure

*   `src/config`: Contains the configuration schema (`fields.js`).
*   `src/components`: Reusable UI components (`DynamicForm`, `UserList`).
*   `src/services`: API communication layer.
*   `src/index.css`: Global styles and design system tokens.
# deltasigmaventures
