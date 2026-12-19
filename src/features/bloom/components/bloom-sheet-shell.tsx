import type { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { withUniwind } from 'uniwind';
import { Dialog } from 'heroui-native';
import { KeyboardAwareScrollView, useReanimatedKeyboardAnimation } from 'react-native-keyboard-controller';

import { Colors } from '@/constants/theme';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';

const KeyboardScroll = withUniwind(KeyboardAwareScrollView);

type BloomSheetShellProps = {
  isOpen: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
};

/**
 * The editorial paper sheet every Bloom form lives in: bottom-docked, rounded, warm.
 * The sheet rides above the keyboard as it rises, so the save button is always reachable.
 */
export function BloomSheetShell({ isOpen, onClose, eyebrow, title, children, footer }: BloomSheetShellProps) {
  const { height } = useWindowDimensions();
  const { height: keyboardHeight } = useReanimatedKeyboardAnimation();
  const keyboardLift = useAnimatedStyle(() => ({
    paddingBottom: Math.max(0, -keyboardHeight.get()),
  }));
  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={(open: boolean) => {
        if (!open) onClose();
      }}>
      <Dialog.Portal disableFullWindowOverlay className="justify-end">
        <Dialog.Overlay />
        <Animated.View style={keyboardLift} className="justify-end p-3">
          <Dialog.Content
            isSwipeable={false}
            className="rounded-[28px] border border-line bg-surface p-5"
            style={{ maxHeight: height * 0.86 }}>
            <View className="gap-3">
              <View className="flex-row items-center">
                <BloomPressable
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                  hitSlop={10}
                  onPress={onClose}
                  className="h-9 w-9 items-center justify-center rounded-full border border-line bg-background">
                  <BloomIcon name="close" size={17} color={Colors.light.text} />
                </BloomPressable>
              </View>
              <View className="gap-1">
                {eyebrow ? (
                  <BloomText type="eyebrow" className="text-[11px] uppercase tracking-wide">
                    {eyebrow}
                  </BloomText>
                ) : null}
                <BloomText type="section" className="text-[24px] leading-[27px]">
                  {title}
                </BloomText>
              </View>
              <KeyboardScroll
                className="w-full"
                contentContainerClassName="gap-4 pb-2"
                style={{ maxHeight: height * 0.56 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                bottomOffset={20}>
                {children}
              </KeyboardScroll>
              {footer ? <View className="gap-2 pt-1">{footer}</View> : null}
            </View>
          </Dialog.Content>
        </Animated.View>
      </Dialog.Portal>
    </Dialog>
  );
}
