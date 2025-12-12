// src/pages/SignUpPage.tsx

import { SignUp } from '@clerk/clerk-react';

const SignUpPage = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '50px' }}>
      {/* The 'path' prop must match the route path defined in main.jsx ('/sign-up')
        'routing="path"' tells Clerk to use React Router for redirects.
      */}
      <SignUp 
        path="/sign-up" 
        routing="path" 
        signInUrl="/sign-in" // Link back to the sign-in page
      />
    </div>
  );
};

export default SignUpPage;