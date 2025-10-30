import { Tabs } from 'expo-router';
import { Home, CreditCard, MessageSquare, User } from 'lucide-react-native';

export default function TenantTabLayout() {
  // Same styling as Landlord for a unified look
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#7f9cf5',
      tabBarStyle: { 
        backgroundColor: '#ffffff',
        borderTopColor: '#f5f5f5', 
        paddingVertical: 10,
        height: 70, 
      },
      tabBarLabelStyle: {
        fontSize: 12,
        marginBottom: 5,
      },
      headerStyle: {
        backgroundColor: '#f5f5f5',
      }
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Payments',
          tabBarIcon: ({ color }) => <CreditCard color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Chat',
          tabBarIcon: ({ color }) => <MessageSquare color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}