import { StyleSheet, View } from 'react-native';
import Colors from '@/constants/Colors';

export function Card({ children, style }: { children: React.ReactNode; style?: any }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.mint,
    borderRadius: 22,
    padding: 18,
    overflow: 'hidden',
  },
});
