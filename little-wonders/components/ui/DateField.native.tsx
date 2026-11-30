import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { dateKey, localDate } from '@/utils/date';

import type { DateFieldProps } from './DateField.types';

export function DateField({ value, label, initial, min, max, onChange }: DateFieldProps) {
  const [visible, setVisible] = useState(false);
  const [draft, setDraft] = useState(value || initial);
  const close = () => setVisible(false);
  const picker = visible ? (
    <DateTimePicker
      value={localDate(draft)}
      minimumDate={min ? localDate(min) : undefined}
      maximumDate={max ? localDate(max) : undefined}
      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
      locale={Platform.OS === 'ios' ? 'zh-Hans' : undefined}
      themeVariant="light"
      onDismiss={close}
      onValueChange={(_, date) => {
        const key = dateKey(date);
        if (Platform.OS === 'android') {
          onChange(key);
          close();
        } else {
          setDraft(key);
        }
      }}
    />
  ) : null;

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={value ? `${label}，${value}` : label}
        style={styles.field}
        onPress={() => { setDraft(value || initial); setVisible(true); }}>
        <Text style={value ? styles.value : styles.placeholder}>{value || label}</Text>
      </Pressable>
      {Platform.OS === 'ios' ? (
        <Modal transparent animationType="slide" visible={visible} onRequestClose={close}>
          <View style={styles.overlay}>
            <View style={styles.sheet}>
              <Text style={styles.heading}>{label}</Text>
              {picker}
              <Button title={Copy.confirm} onPress={() => { onChange(draft); close(); }} />
              <Button title={Copy.cancel} variant="ghost" onPress={close} />
            </View>
          </View>
        </Modal>
      ) : picker}
    </>
  );
}

const styles = StyleSheet.create({
  field: { padding: 14, borderWidth: 1, borderColor: Colors.border, borderRadius: 14, marginBottom: 14, backgroundColor: Colors.surface },
  value: { fontSize: 15, color: Colors.text },
  placeholder: { fontSize: 15, color: Colors.muted },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: Colors.overlay },
  sheet: { backgroundColor: Colors.surface, padding: 20, paddingBottom: 32, borderTopLeftRadius: 22, borderTopRightRadius: 22, gap: 8 },
  heading: { fontSize: 18, fontWeight: '700', color: Colors.text },
});
