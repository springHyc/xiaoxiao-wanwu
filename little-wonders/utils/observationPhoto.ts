import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';
import type { ImagePickerAsset } from 'expo-image-picker';

export async function saveObservationPhoto(photo: ImagePickerAsset, id: string) {
  if (Platform.OS === 'web') return photo.base64 ? `data:${photo.mimeType ?? 'image/jpeg'};base64,${photo.base64}` : undefined;
  const extension = photo.uri.match(/\.(jpe?g|png|webp|heic)(?:\?|$)/i)?.[1] ?? 'jpg';
  const stored = new File(Paths.document, `observation-${id}.${extension}`);
  await new File(photo.uri).copy(stored);
  return stored.name;
}

export function observationPhotoUri(photo: string) {
  return Platform.OS !== 'web' && /^observation-[\w.-]+$/.test(photo)
    ? new File(Paths.document, photo).uri
    : photo;
}

export function removeObservationPhoto(uri?: string) {
  if (Platform.OS === 'web' || !uri) return;
  const file = new File(observationPhotoUri(uri));
  if (file.exists && file.name.startsWith('observation-')) file.delete();
}
