import { Text as DefaultText, TextProps, View as DefaultView, ViewProps, ScrollView as DefaultScrollView, ScrollViewProps } from 'react-native';
import Colors from '@/constants/Colors';

export function Text(props: TextProps) {
  return <DefaultText style={[{ color: Colors.text }, props.style]} {...props} />;
}

export function View(props: ViewProps) {
  return <DefaultView style={[{ backgroundColor: Colors.background }, props.style]} {...props} />;
}

export function ScrollView(props: ScrollViewProps) {
  return <DefaultScrollView style={[{ backgroundColor: Colors.background }, props.style]} {...props} />;
}
