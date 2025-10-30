import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { supabase } from '../../lib/supabase';
import { useAuth, UserRole } from '../../lib/AuthContext';
import Button from '../../components/ui/Button'; // Assuming you create this
import Card from '../../components/ui/Card'; // Assuming you create this

// Tailwind styling for minimal, light theme
const containerClasses = "flex-1 justify-center items-center bg-white p-6";
const inputClasses = "w-full p-3 bg-light-gray rounded-lg mb-4 text-base";
const titleClasses = "text-3xl font-bold mb-8 text-primary-accent";
const roleButtonClasses = "p-3 rounded-lg w-1/2 flex-1 items-center mx-1";

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { setMockRole } = useAuth(); // Mock role setter

  async function handleAuth() {
    setLoading(true);
    let error = null;

    if (isLogin) {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      error = signInError;
    } else {
      const { error: signUpError } = await supabase.auth.signUp({ email, password });
      error = signUpError;
      if (!error) Alert.alert('Check your email', 'Please verify your email to log in!');
    }

    if (error) Alert.alert('Error', error.message);
    setLoading(false);
  }

  // Temporary UI for role selection after login success
  const handleRoleSelection = (role: UserRole) => {
    setMockRole(role);
  };

  return (
    <View className={containerClasses}>
      <Text className={titleClasses}>RoomTrack</Text>

      <Card className="p-6 w-full max-w-sm shadow-md">
        <TextInput
          onChangeText={setEmail}
          value={email}
          placeholder="Email address"
          autoCapitalize="none"
          className={inputClasses}
        />
        <TextInput
          onChangeText={setPassword}
          value={password}
          placeholder="Password"
          secureTextEntry={true}
          autoCapitalize="none"
          className={inputClasses}
        />
        
        <Button 
            title={isLogin ? 'Sign In' : 'Sign Up'} 
            onPress={handleAuth} 
            loading={loading}
            className="mb-4"
        />

        <Pressable onPress={() => setIsLogin(!isLogin)} className="items-center">
            <Text className="text-sm text-primary-accent">
                {isLogin ? "Need an account? Sign Up" : "Already have an account? Sign In"}
            </Text>
        </Pressable>
      </Card>

      {/* Role Selection Placeholder - Remove after proper DB integration */}
      <View className="mt-8">
        <Text className="text-center mb-4 text-lg font-semibold">Select Role (DEV ONLY)</Text>
        <View className="flex-row justify-between w-full max-w-sm">
          <Pressable 
            onPress={() => handleRoleSelection('landlord')} 
            className={`${roleButtonClasses} bg-sky-blue`}
          >
            <Text className="text-white font-bold">Landlord</Text>
          </Pressable>
          <Pressable 
            onPress={() => handleRoleSelection('tenant')} 
            className={`${roleButtonClasses} bg-primary-accent`}
          >
            <Text className="text-white font-bold">Tenant</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}