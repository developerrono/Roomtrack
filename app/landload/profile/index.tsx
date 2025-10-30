import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../../lib/AuthContext';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import { LogOut, User as UserIcon } from 'lucide-react-native';

export default function LandlordProfileScreen() {
  const { user } = useAuth();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert('Sign Out Error', error.message);
    } 
    // The AuthContext listener will automatically handle the navigation redirection
  };

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-6 text-gray-800">💼 Landlord Profile</Text>

      {/* User Information Card */}
      <Card className="p-5 mb-6">
        <View className="flex-row items-center mb-4 border-b border-light-gray pb-4">
          <UserIcon color="#7f9cf5" size={40} className="mr-4"/>
          <View>
            <Text className="text-xl font-semibold text-gray-800">Jane Doe (Placeholder)</Text>
            <Text className="text-gray-500">Landlord Account</Text>
          </View>
        </View>

        <Text className="text-sm font-medium text-gray-700">Email:</Text>
        <Text className="text-base text-gray-900 mb-3">{user?.email || 'N/A'}</Text>
        
        <Text className="text-sm font-medium text-gray-700">Total Properties Managed:</Text>
        <Text className="text-base text-gray-900 mb-3">5</Text>

        <Text className="text-sm font-medium text-gray-700">Contact Number:</Text>
        <Text className="text-base text-gray-900">+254 7XX XXX XXX</Text>
      </Card>

      {/* Settings and Logout */}
      <Button 
        title="App Settings" 
        onPress={() => Alert.alert('Settings', 'Settings functionality coming soon.')}
        className="mb-4 bg-sky-blue"
      />

      <Button
        title="Sign Out" 
        onPress={handleSignOut}
        // Custom styling for a prominent, non-primary action color
        className="bg-red-500/80" 
      >
        <View className="flex-row items-center">
            <LogOut color="#ffffff" size={20} className="mr-2"/>
            <Text className="text-white text-lg font-semibold">Sign Out</Text>
        </View>
      </Button>
    </ScrollView>
  );
}