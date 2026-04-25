import { useAuth } from './contexts/AuthContext';
import { Redirect } from 'expo-router';
import LoginScreen from './login';

export default function Index() {
  const { isLoggedIn } = useAuth();

  if (isLoggedIn) {
    return <Redirect href="/(tabs)/index" />;
  }

  return <LoginScreen />;
}