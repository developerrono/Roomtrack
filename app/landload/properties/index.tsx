import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function LandlordPropertiesScreen() {
  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4 text-gray-800">🏠 Property Management</Text>
      <Card className="p-4 mb-4">
        <Text className="text-lg font-semibold text-primary-accent">Total Units: 12</Text>
        <Text className="text-gray-600 mt-2">Tap to view details or add new properties.</Text>
      </Card>
      {/* List of Properties Placeholder */}
      <View className="mt-4">
        <Text className="text-xl font-semibold mb-3">Available Units (5)</Text>
        {['House A, Unit 101', 'Apartment B, Room 2'].map((item, index) => (
          <View key={index} className="p-3 mb-2 bg-light-gray rounded-lg">
            <Text className="text-gray-700">{item}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}