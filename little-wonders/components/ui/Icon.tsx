import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { ColorValue } from 'react-native';
import Colors from '@/constants/Colors';

const ICON_MAP: Record<string, keyof typeof Feather.glyphMap> = {
  home: 'home',
  compass: 'compass',
  calendar: 'calendar',
  user: 'user',
  play: 'play-circle',
  pause: 'pause-circle',
  check: 'check-circle',
  chevronRight: 'chevron-right',
  chevronLeft: 'chevron-left',
  chevronDown: 'chevron-down',
  search: 'search',
  heart: 'heart',
  x: 'x',
  settings: 'settings',
  bell: 'bell',
  book: 'book-open',
  leaf: 'feather',
  puzzle: 'aperture',
  landmark: 'book-open',
  orbit: 'moon',
  wind: 'wind',
  cloud: 'cloud-rain',
  sun: 'sun',
  camera: 'camera',
  arrowRight: 'arrow-right',
};

export function Icon({ name, size = 20, color }: { name: string; size?: number; color?: ColorValue }) {
  if (name === 'sprout' || name === 'leaf') {
    return <MaterialCommunityIcons name={name === 'sprout' ? 'sprout' : 'leaf'} size={size} color={(color as string) || Colors.text} />;
  }
  const iconName = ICON_MAP[name] || 'circle';
  return <Feather name={iconName} size={size} color={(color as string) || Colors.text} />;
}
