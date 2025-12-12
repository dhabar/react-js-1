// src/pages/SignInPage.tsx

import { SignIn } from '@clerk/clerk-react';

const SignInPage = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '50px' }}>
      {/* The 'path' prop must match the route path defined in main.jsx ('/sign-in')
        'routing="path"' tells Clerk to use React Router for redirects.
      */}
      <SignIn 
        path="/sign-in" 
        routing="path" 
        signUpUrl="/sign-up" // Link to the sign-up page
      />
    </div>
  );
};

export default SignInPage;