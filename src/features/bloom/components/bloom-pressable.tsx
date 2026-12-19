import type { ComponentProps } from 'react';
import { PressableFeedback } from 'heroui-native';
import { Presets } from 'react-native-pulsar';

type Props = ComponentProps<typeof PressableFeedback> & {
  haptic?: 'selection' | 'none';
  disabled?: boolean;
};

/** HeroUI's press animation plus the right haptic on every tap; shared by every Bloom control. */
export function BloomPressable({ onPress, haptic = 'selection', disabled, ...rest }: Props) {
  return (
    <PressableFeedback
      isDisabled={disabled}
      onPress={(event) => {
        if (haptic === 'selection') Presets.System.selection();
        if (typeof onPress === 'function') onPress(event);
      }}
      {...rest}
    />
  );
}
