import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import * as Speech from 'expo-speech';

export default function StoryEndScreen() {
  const review = () => {
    Speech.speak(Copy.reviewStoryText, {
      language: 'zh-CN',
      rate: 0.85,
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.illustration} />
      <Text style={styles.title}>{Copy.storyFinishedTitle}</Text>
      <Text style={styles.subtitle}>{Copy.storyFinishedSubtitle}</Text>

      <View style={styles.actions}>
        <Button title={Copy.playQuiz} onPress={() => router.push('/course/quiz')} icon={<Icon name="arrowRight" size={18} color={Colors.surface} />} />
        <Button title={Copy.reviewAudio} variant="secondary" onPress={review} />
        <Button title={Copy.restLater} variant="ghost" onPress={() => router.push('/')} />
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
    gap: 18,
  },
  illustration: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.mint,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
    textAlign: 'center',
  },
  actions: {
    width: '100%',
    gap: 12,
    marginTop: 20,
  },
});
