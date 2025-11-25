# CRM Frontend

This project is a React 19 + Vite Single Page Application (SPA) that serves as the frontend client for the Spring Boot CRM Backend Service.
It communicates with the backend using REST APIs for authentication, customer management, and lead management.

## Setup

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone or extract the project
2. Copy environment file:
   ```cmd
   copy .env.local.example .env.local
   ```

3. Update `.env.local` if your backend is not at `http://localhost:8080`:
   ```
   VITE_API_URL=http://your-backend-url:8080
   ```

4. Install dependencies:
   ```cmd
   npm install
   ```

## Running Locally

### Development Server

Start the dev server:
```cmd
npm run dev
```

The app will be available at `http://localhost:5173` (or the URL shown in terminal).

### Build for Production

```cmd
npm run build
```

Output is in the `dist` folder.

### Preview Production Build

```cmd
npm run preview
```

## Using the App

1. **Register**: Create a new account on the `/register` page
2. **Login**: Log in with your credentials on the `/login` page
3. **Dashboard**: View links to Customers and Leads
4. **Customers**: CRUD operations for customer records
5. **Leads**: CRUD operations for lead records
6. **Logout**: Click the logout button in the top-right navigation

## Features

- ✅ JWT-based authentication (token stored in localStorage)
- ✅ Protected routes (redirects to login if not authenticated)
- ✅ Customer management (list, create, edit, delete)
- ✅ Lead management (list, create, edit, delete)
- ✅ Responsive UI with Tailwind CSS
- ✅ Form validation with react-hook-form + yup
- ✅ Error handling and loading states
- ✅ Axios API client with automatic token injection

## Environment Variables

- `VITE_API_URL`: Backend API base URL (default: `http://localhost:8080`)

## Tech Stack

- **React**: 19.0.0
- **Vite**: 5.4.0
- **React Router**: 6.28.0
- **Axios**: 1.7.4
- **Tailwind CSS**: 3.4.1
- **React Hook Form**: 7.52.2
- **Yup**: 1.4.0

## Troubleshooting

- **CORS errors**: Ensure your backend CORS is configured to allow `http://localhost:5173`
- **401/403 errors**: Check that your JWT token is valid and not expired
- **API not found**: Verify backend is running on `http://localhost:8080` and configured correctly in `.env.local`
