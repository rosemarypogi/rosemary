import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';

export default function DrawerLayout() {
  return (
    <Drawer
      id="main-drawer"
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: '#b4512c',
        drawerInactiveTintColor: '#6d6b65',
        drawerStyle: { backgroundColor: '#fffdf8', width: 280 },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{ title: 'Main Navigation', drawerIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} /> }}
      />
      <Drawer.Screen
        name="profile"
        options={{ title: 'My Profile', drawerIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} /> }}
      />
      <Drawer.Screen
        name="settings"
        options={{ title: 'Settings', drawerIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} /> }}
      />
    </Drawer>
  );
}
