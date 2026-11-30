import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

const CHILDREN = [
  { name: Copy.defaultChildName, age: 6 },
  { name: Copy.childNameGuoguo, age: 9 },
];

export default function ChildrenScreen() {
  const { state, saveState } = useApp();

  const switchChild = (idx: number) => {
    const child = CHILDREN[idx];
    saveState({ name: child.name, age: child.age, child: idx });
    router.push('/');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.switchChildTitle}</Text>
      {CHILDREN.map((child, idx) => (
        <Pressable
          key={child.name}
          style={[styles.childCard, state.child === idx && styles.childActive]}
          onPress={() => switchChild(idx)}>
          <Text style={[styles.childName, state.child === idx && styles.childNameActive]}>
            {Copy.childAge(child.name, child.age)}
          </Text>
        </Pressable>
      ))}
      <Button title={Copy.addChild} variant="secondary" onPress={() => router.push('/create')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 22,
    paddingBottom: 120,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  childCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  childActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  childName: {
    fontSize: 16,
    color: Colors.text,
  },
  childNameActive: {
    fontWeight: '600',
    color: Colors.primary,
  },
});
