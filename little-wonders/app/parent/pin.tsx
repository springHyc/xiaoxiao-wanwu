import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';

const PIN = '1234';

export default function PinScreen() {
  const [pin, setPin] = useState('');

  const press = (n: string) => {
    const next = pin + n;
    if (next.length === 4) {
      if (next === PIN) {
        router.replace('/parent/space');
      } else {
        setPin('');
      }
    } else {
      setPin(next);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.pinTitle}</Text>
      <Text style={styles.subtitle}>{Copy.pinHint}</Text>
      <View style={styles.dots}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={[styles.dot, i < pin.length && styles.dotFilled]} />
        ))}
      </View>
      <View style={styles.pad}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((n, i) => (
          <Pressable
            key={i}
            style={styles.key}
            onPress={() => {
              if (n === '⌫') setPin((p) => p.slice(0, -1));
              else if (n) press(n);
            }}>
            <Text style={styles.keyText}>{n}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 22,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 30,
  },
  dots: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 40,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  dotFilled: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 280,
    justifyContent: 'space-between',
  },
  key: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: {
    fontSize: 28,
    fontWeight: '500',
    color: Colors.text,
  },
});
