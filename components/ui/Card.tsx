import React from 'react';
import { View } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <View
      className={`
        bg-white 
        rounded-xl 
        shadow-md 
        shadow-gray-300 
        overflow-hidden
        ${className}
      `}
    >
      {children}
    </View>
  );
};

export default Card;