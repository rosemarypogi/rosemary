import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#b4512c',
        tabBarInactiveTintColor: '#7d8490',
        tabBarStyle: { backgroundColor: '#fffdf8', borderTopColor: '#e5dfd2' },
      }}
    >
      <Tabs.Screen name="dashboard" options={{ title: 'Dashboard' }} />
    </Tabs>
  );
}
