import { useUser, UserButton, SignOutButton } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  // Access the signed-in user's data using the useUser hook
  const { isLoaded, user } = useUser();

  if (!isLoaded) {
    // This state shouldn't happen often if ProtectedRoute is working, but it's good practice
    return <p>Loading user data...</p>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Protected Dashboard</h1>
      
      {/* Greet the user by their name */}
      <p>Hello, **{user?.firstName || user?.username || 'Authenticated User'}**!</p>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', margin: '20px 0' }}>
        {/* Component to manage user profile and sign out */}
        <UserButton afterSignOutUrl="/" /> 
        
        {/* Simple sign out button */}
        <SignOutButton>
          <button style={{ padding: '10px 15px', cursor: 'pointer' }}>
            Sign Out
          </button>
        </SignOutButton>
      </div>

      <hr />
      
      <h3>Navigation</h3>
      <nav style={{ display: 'flex', gap: '15px' }}>
        <Link to="/">Go to Public Home</Link>
      </nav>
      
      <p style={{ marginTop: '20px' }}>
        This page is protected by the `ProtectedRoute` component. If you sign out, 
        you will be redirected to the sign-in page.
      </p>
    </div>
  );
};

export default Dashboard;