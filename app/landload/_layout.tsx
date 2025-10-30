import { Tabs } from 'expo-router';
import { Home, ClipboardList, MessageSquare, User } from 'lucide-react-native'; // Lucide icons

export default function LandlordTabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#7f9cf5', // primary-accent
      tabBarStyle: { 
        backgroundColor: '#ffffff', // white background
        borderTopColor: '#f5f5f5', // light-gray border
        paddingVertical: 10,
        height: 70, // Increase height for better spacing
      },
      tabBarLabelStyle: {
        fontSize: 12,
        marginBottom: 5,
      },
      headerStyle: {
        backgroundColor: '#f5f5f5', // Light header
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
        name="properties"
        options={{
          title: 'Properties',
          tabBarIcon: ({ color }) => <ClipboardList color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Payments',
          tabBarIcon: ({ color }) => <LucideIcon name="wallet" color={color} size={24} />, // Placeholder for Lucide
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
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