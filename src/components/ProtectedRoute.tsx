
import { useAuth } from '@clerk/clerk-react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Use the Clerk hook to get the authentication status
  const { isLoaded, isSignedIn } = useAuth();

  // Wait until Clerk has finished checking the user's status
  if (!isLoaded) {
    // You can use a better loading spinner/component here
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading authentication...</div>;
  }

  // If the user is signed in, render the content of the nested route
  if (isSignedIn) {
    // <Outlet /> renders the child component (e.g., <Dashboard />)
    return <Outlet />;
  }

  // If the user is NOT signed in, redirect them to the sign-in page
  // 'replace' prevents the user from navigating back to the protected page after redirect
  return <Navigate to="/sign-in" replace />;
};

export default ProtectedRoute;