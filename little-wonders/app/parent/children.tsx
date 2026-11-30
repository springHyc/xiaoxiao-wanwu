import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { ageFromBirthday } from '@/utils/date';

export default function ChildrenScreen() {
  const { family, activeChild, selectChild } = useApp();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>孩子档案</Text>
      {family.children.map((child) => {
        const age = child.birthday ? ageFromBirthday(child.birthday) ?? child.age : child.age;
        const selected = child.id === activeChild?.id;
        return (
          <View key={child.id} style={[styles.card, selected && styles.selected]}>
            <Pressable accessibilityRole="button" accessibilityState={{ selected }} style={styles.child}
              onPress={() => { selectChild(child.id); router.dismissTo('/'); }}>
              <Text style={styles.name}>{Copy.childAge(child.name, age)}</Text>
              <Text style={styles.school}>{child.school === 'kindergarten' ? Copy.kindergarten : Copy.primarySchool}</Text>
            </Pressable>
            <Button title="编辑" variant="ghost"
              onPress={() => router.push({ pathname: '/create', params: { id: child.id } })} />
          </View>
        );
      })}
      <Button title={Copy.addChild} variant="secondary" onPress={() => router.push('/create')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingBottom: 100, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 8 },
  selected: { borderColor: Colors.primary, backgroundColor: Colors.mint },
  child: { flex: 1, padding: 8, gap: 4 },
  name: { fontSize: 16, fontWeight: '600', color: Colors.text },
  school: { fontSize: 12, color: Colors.muted },
});
