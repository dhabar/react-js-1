import {
  SignedIn,
  SignedOut,
  // We'll use Link for navigation instead of the SignUpButton here,
  // to direct them to our custom /sign-up route.
  UserButton,
} from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        paddingBottom: '20px',
        borderBottom: '1px solid #ccc'
      }}>
        <h2>Vite + Clerk + Router App</h2>

        <nav style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          {/* Always available link to the home page */}
          <Link to="/">Home</Link>
          
          <SignedOut>
            {/* Links for signed-out users */}
            <Link to="/sign-in">Sign In</Link>
            <Link to="/sign-up">Sign Up</Link>
          </SignedOut>

          <SignedIn>
            {/* Links for signed-in users */}
            <Link to="/dashboard" style={{ fontWeight: 'bold' }}>Dashboard</Link>
            
            {/* Clerk User Button */}
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </nav>
      </header>

      {/* Main Content Area */}
      <main style={{ paddingTop: '40px', textAlign: 'center' }}>
        <h1>Welcome to the Public Home Page!</h1>
        <p>Use the navigation above to sign in or view the protected dashboard.</p>
      </main>
    </div>
  );
}