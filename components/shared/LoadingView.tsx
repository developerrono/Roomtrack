import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

const LoadingView: React.FC = () => {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <ActivityIndicator size="large" color="#7f9cf5" /> 
      <Text className="mt-4 text-primary-accent">Loading RoomTrack...</Text>
    </View>
  );
};

export default LoadingView;