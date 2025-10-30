import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

export default function TenantPaymentsScreen() {
  const handleMpesaPayment = () => {
    // Placeholder for M-Pesa Integration Logic (STK Push)
    Alert.alert(
      "M-Pesa Payment", 
      "Initiating M-Pesa STK Push for Ksh 35,000. Check your phone for prompt."
    );
  };

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4 text-gray-800">💸 My Rent</Text>
      
      {/* Rent Due Card */}
      <Card className="p-6 mb-6 bg-red-100 border-l-4 border-red-500">
        <Text className="text-base text-gray-600">Amount Due:</Text>
        <Text className="text-4xl font-bold text-red-700 mb-4">Ksh 35,000</Text>
        <Text className="text-base text-gray-600">Due Date: **November 1st, 2025**</Text>
      </Card>

      <Button title="Pay Now via M-Pesa" onPress={handleMpesaPayment} className="mb-6 bg-green-500" />

      {/* Payment History */}
      <Text className="text-xl font-semibold mb-3">Payment History</Text>
      <Card className="p-4">
        {['Oct 2025 (Ksh 35K)', 'Sep 2025 (Ksh 35K)'].map((item, index) => (
          <View key={index} className={`p-2 ${index > 0 ? 'border-t border-light-gray' : ''} flex-row justify-between`}>
            <Text className="text-gray-700">{item}</Text>
            <Text className="text-green-600">Paid</Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}