import { View, TextInput } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type BloomFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  autoFocus?: boolean;
  keyboardType?: 'default' | 'number-pad';
  maxLength?: number;
  hint?: string;
  autoCorrect?: boolean;
  returnKeyType?: 'done' | 'next' | 'default';
  onSubmitEditing?: () => void;
};

/** Warm paper text field used across every Bloom sheet. */
export function BloomField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  autoFocus = false,
  keyboardType = 'default',
  maxLength,
  hint,
  autoCorrect = false,
  returnKeyType,
  onSubmitEditing,
}: BloomFieldProps) {
  return (
    <View className="gap-1.5">
      <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
        {label}
      </BloomText>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.light.textSecondary}
        autoFocus={autoFocus}
        autoCorrect={autoCorrect}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        multiline={multiline}
        keyboardType={keyboardType}
        maxLength={maxLength}
        className={cn(
          'rounded-2xl border border-line bg-background px-4 text-[14px] text-ink',
          multiline ? 'min-h-[84px] py-3 leading-[19px]' : 'py-3 leading-none',
        )}
        style={multiline ? { textAlignVertical: 'top' } : undefined}
      />
      {hint ? <BloomText type="micro" className="text-[10px]">{hint}</BloomText> : null}
    </View>
  );
}
