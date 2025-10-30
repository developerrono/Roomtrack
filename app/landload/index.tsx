import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useAuth } from '../../lib/AuthContext';
import Card from '../../components/ui/Card';

export default function LandlordDashboardScreen() {
  const { user } = useAuth();
  
  // Dummy data for cards
  const summaryData = [
    { title: 'Total Units', value: '12', color: 'bg-primary-accent' },
    { title: 'Rent Due', value: 'Ksh 150K', color: 'bg-red-400' },
    { title: 'New Messages', value: '3', color: 'bg-sky-blue' },
  ];

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4">Welcome back, Landlord!</Text>
      
      {/* Summary Cards */}
      <View className="flex-row flex-wrap justify-between mb-6">
        {summaryData.map((item, index) => (
          <Card key={index} className={`w-[48%] mb-4 p-4 rounded-xl ${item.color}`}>
            <Text className="text-white text-3xl font-bold mb-1">{item.value}</Text>
            <Text className="text-white text-sm opacity-80">{item.title}</Text>
          </Card>
        ))}
      </View>

      {/* Quick Actions */}
      <Text className="text-xl font-semibold mb-3 text-gray-700">Quick Actions</Text>
      <View>
        <Pressable className="bg-light-gray p-4 rounded-xl mb-3 flex-row items-center justify-between">
            <Text className="font-medium text-lg text-gray-800">Add New Property</Text>
            {/* Add an icon here, e.g., PlusCircle */}
        </Pressable>
        <Pressable className="bg-light-gray p-4 rounded-xl mb-3 flex-row items-center justify-between">
            <Text className="font-medium text-lg text-gray-800">Send Announcement</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}