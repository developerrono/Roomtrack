import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { supabase } from '../../../../lib/supabase';
import { useAuth } from '../../../../lib/AuthContext';
import Button from '../../../../components/ui/Button';
import Card from '../../../../components/ui/Card';
import { Home, FileText, LogOut } from 'lucide-react-native';

export default function TenantProfileScreen() {
  const { user } = useAuth();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert('Sign Out Error', error.message);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-6 text-gray-800">👤 My Rental Profile</Text>

      {/* Rental Details Card */}
      <Card className="p-5 mb-6 bg-sky-blue/20">
        <View className="flex-row items-center mb-4 border-b border-light-gray pb-4">
          <Home color="#7f9cf5" size={32} className="mr-3"/>
          <View>
            <Text className="text-xl font-semibold text-primary-accent">Apartment B, Unit 2</Text>
            <Text className="text-gray-600">Landlord: Jane Doe</Text>
          </View>
        </View>

        <Text className="text-sm font-medium text-gray-700">Monthly Rent:</Text>
        <Text className="text-base text-gray-900 mb-3 font-bold">Ksh 35,000</Text>
        
        <Text className="text-sm font-medium text-gray-700">Lease End Date:</Text>
        <Text className="text-base text-gray-900 mb-3">April 30th, 2026</Text>
      </Card>

      {/* Document/Agreement Action */}
      <Button 
        title="View Rental Agreement" 
        onPress={() => Alert.alert('Agreement', 'Displaying PDF/document viewer.')}
        className="mb-6 bg-primary-accent/90"
      >
        <View className="flex-row items-center">
            <FileText color="#ffffff" size={20} className="mr-2"/>
            <Text className="text-white text-lg font-semibold">View Rental Agreement</Text>
        </View>
      </Button>

      {/* Logout */}
      <Button 
        title="Sign Out" 
        onPress={handleSignOut}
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