import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';

export default function TabLayout() {
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.muted,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.label,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: Copy.today,
            tabBarIcon: ({ color }) => <Icon name="home" color={color} size={22} />,
          }}
        />
        <Tabs.Screen
          name="discover"
          options={{
            title: Copy.discover,
            tabBarIcon: ({ color }) => <Icon name="compass" color={color} size={22} />,
          }}
        />
        <Tabs.Screen
          name="plan"
          options={{
            title: Copy.plan,
            tabBarIcon: ({ color }) => <Icon name="calendar" color={color} size={22} />,
          }}
        />
        <Tabs.Screen
          name="parent"
          options={{
            title: Copy.parent,
            tabBarIcon: ({ color }) => <Icon name="user" color={color} size={22} />,
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopWidth: 0,
    height: 72,
    paddingBottom: 10,
    paddingTop: 8,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 32,
    elevation: 4,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    position: 'absolute',
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
});
