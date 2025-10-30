import { Stack, Redirect } from 'expo-router';
import { AuthProvider, useAuth } from '../lib/AuthContext';
import { View } from 'react-native';
import LoadingView from '../components/shared/LoadingView';

// Wrap the app with AuthProvider
const RootLayout = () => {
  return (
    <AuthProvider>
      <RootLayoutInner />
    </AuthProvider>
  );
}

// Inner layout handles the Auth/App switch
const RootLayoutInner = () => {
  const { session, loading, role } = useAuth();

  if (loading) {
    return <LoadingView />;
  }
  
  // If the user is NOT logged in, redirect to the Auth flow
  if (!session) {
    return <Redirect href="/auth" />;
  }

  // If the user IS logged in, redirect based on their role
  if (role === 'landlord') {
    return <Redirect href="/landload" />;
  }
  
  if (role === 'tenant') {
    return <Redirect href="/Tenant" />;
  }

  // Fallback for logged-in user without a set role (e.g., initial login)
  // We can redirect to a role selection/onboarding screen here.
  return <Redirect href="/auth" />; // Redirect to a placeholder for now
};

export default RootLayout;