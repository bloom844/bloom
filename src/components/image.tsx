import { Image as ExpoImage } from 'expo-image';
import { withUniwind } from 'uniwind';

/** expo-image with Uniwind className support (it drops className on its own). */
export const Image = withUniwind(ExpoImage);
