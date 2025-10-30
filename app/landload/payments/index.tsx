import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import Card from '../../../components/ui/Card';

export default function LandlordPaymentsScreen() {
  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4 text-gray-800">💰 Rent Tracking</Text>
      <Card className="p-4 mb-4 bg-sky-blue">
        <Text className="text-white text-xl font-bold">Upcoming: Ksh 80,000</Text>
        <Text className="text-white opacity-80 mt-1">Payments due in the next 7 days.</Text>
      </Card>
      {/* Payment History List Placeholder */}
      <View className="mt-4">
        <Text className="text-xl font-semibold mb-3">Recent Payments</Text>
        {['Tenant X paid Ksh 45K', 'Tenant Y paid Ksh 35K'].map((item, index) => (
          <View key={index} className="p-3 mb-2 border-b border-light-gray flex-row justify-between">
            <Text className="text-gray-700">{item}</Text>
            <Text className="text-green-600 font-medium">Completed</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}