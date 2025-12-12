// src/main.jsx (FINAL, WORKING VERSION)

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

// --- Clerk Imports ---
import { ClerkProvider } from '@clerk/clerk-react';

// --- React Router Imports ---
import { 
    createBrowserRouter, 
    RouterProvider, 
    useNavigate, 
    Outlet 
} from 'react-router-dom';

// --- Component Imports (Ensure these files exist) ---
import App from './App.tsx'; 
import ProtectedRoute from './components/ProtectedRoute.tsx'; 
import Dashboard from './pages/Dashboard.tsx'; 
import SignInPage from './pages/SignInPage.tsx'; 
import SignUpPage from './pages/SignUpPage.tsx'; 

// --- Configuration ---
const PUBLISHABLE_KEY = 'pk_test_d2VsbC1tb25hcmNoLTUwLmNsZXJrLmFjY291bnRzLmRldiQ';
if (!PUBLISHABLE_KEY) {
    throw new Error('Add your Clerk Publishable Key to the .env file');
}

// --- 1. Clerk Layout Component ---
// This component sits inside the RouterProvider context, allowing it to use useNavigate().
const ClerkLayout = () => {
    const navigate = useNavigate();

    return (
        // ClerkProvider is correctly nested inside the Router context
        <ClerkProvider 
            publishableKey={PUBLISHABLE_KEY}
            // CRITICAL: Passing navigate to Clerk for routing/redirects
            navigate={(to: string) => navigate(to)} 
            afterSignInUrl="/dashboard"
            afterSignUpUrl="/dashboard"
        >
            {/* Outlet renders the child route element that matches the URL */}
            <Outlet /> 
        </ClerkProvider>
    );
};


// --- 2. Route Definition ---
const router = createBrowserRouter([
    {
        path: "/",
        // ClerkLayout is the top-level element, wrapping all other routes
        element: <ClerkLayout />, 
        children: [
            // Public Route: Home Page
            {
                path: "/",
                element: <App />, 
            },
            // Public Route: Sign In
            {
                path: "/sign-in",
                element: <SignInPage />,
            },
            // Public Route: Sign Up
            {
                path: "/sign-up",
                element: <SignUpPage />,
            },
            // Protected Route Segment: Uses the ProtectedRoute component as a gate
            {
                element: <ProtectedRoute />,
                children: [
                    // Protected Route: Dashboard
                    {
                        path: "/dashboard",
                        element: <Dashboard />, 
                    },
                ],
            },
        ]
    },
]);

// --- 3. Rendering ---
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        {/* RouterProvider is the root component, providing context to all children */}
        <RouterProvider router={router} />
    </StrictMode>
);