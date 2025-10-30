import React from 'react';
import { Pressable, Text, ActivityIndicator } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  className?: string; // Allows passing custom Tailwind classes
}

const Button: React.FC<ButtonProps> = ({ title, onPress, loading = false, className = '' }) => {
  return (
    <Pressable
      onPress={!loading ? onPress : undefined}
      className={`
        bg-primary-accent 
        py-3 
        px-4 
        rounded-xl 
        items-center 
        justify-center 
        shadow-md
        ${loading ? 'opacity-70' : ''}
        ${className}
      `}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <Text className="text-white text-lg font-semibold">
          {title}
        </Text>
      )}
    </Pressable>
  );
};

export default Button;