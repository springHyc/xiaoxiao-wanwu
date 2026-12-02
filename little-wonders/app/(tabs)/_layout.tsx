import { Tabs, usePathname } from 'expo-router';
import { ColorValue, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/Themed';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

export default function TabLayout() {
  const { ready, activeChild } = useApp();
  const path = usePathname();
  const welcome = ready && !activeChild && path === '/';
  const navIcon = (name: string, label: string, color: ColorValue, focused: boolean) => (
    <View style={[styles.navItem, focused && styles.navActive]}>
      <Icon name={name} color={color} size={19} />
      <Text style={[styles.navText, focused && styles.navTextActive]}>{label}</Text>
    </View>
  );
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.muted,
          tabBarStyle: [styles.tabBar, welcome && styles.hiddenTabBar],
          tabBarShowLabel: false,
          tabBarItemStyle: styles.tabBarItem,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: Copy.today,
            tabBarIcon: ({ color, focused }) => navIcon('home', Copy.today, color, focused),
          }}
        />
        <Tabs.Screen
          name="discover"
          options={{
            title: Copy.discover,
            tabBarIcon: ({ color, focused }) => navIcon('compass', Copy.discover, color, focused),
          }}
        />
        <Tabs.Screen
          name="plan"
          options={{
            title: Copy.plan,
            tabBarIcon: ({ color, focused }) => navIcon('calendar', Copy.plan, color, focused),
          }}
        />
        <Tabs.Screen
          name="parent"
          options={{
            title: Copy.parent,
            tabBarIcon: ({ color, focused }) => navIcon('user', Copy.parent, color, focused),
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
    height: 64,
    paddingBottom: 6,
    paddingTop: 6,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 32,
    elevation: 2,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    position: 'absolute',
  },
  tabBarItem: { borderRadius: 26 },
  hiddenTabBar: { display: 'none' },
  navItem: {
    width: 70,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  navActive: { backgroundColor: Colors.mint },
  navText: {
    color: Colors.muted,
    fontSize: 10,
    fontWeight: '500',
  },
  navTextActive: { color: Colors.primary },
});
