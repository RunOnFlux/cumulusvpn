/**
 * The app's Text and TextInput: React Native's, with text scaling capped at
 * MAX_FONT_SIZE_MULTIPLIER. Import these instead of the react-native ones
 * (src/components/Text.test.tsx checks that every screen does).
 *
 * At the largest accessibility sizes (up to ~3.1× on iOS, 2× on Android) long
 * words in German, Finnish and the like no longer fit a row and break mid-word
 * ("Automa|tisch"). Capped at 1.5× they wrap between words instead. Sizes below
 * the cap scale exactly as before. A caller may still pass its own
 * `maxFontSizeMultiplier`; an explicit `undefined` still gets the cap.
 *
 * A wrapper, not `Text.defaultProps`: React 19 ignores defaultProps on function
 * components, which Text and TextInput are.
 */
import type { ComponentRef, Ref } from 'react';
import { Text as RNText, TextInput as RNTextInput } from 'react-native';
import type { TextInputProps, TextProps } from 'react-native';

/** Largest text scale the app follows from the system font size setting. */
export const MAX_FONT_SIZE_MULTIPLIER = 1.5;

export function Text(
  props: TextProps & { ref?: Ref<ComponentRef<typeof RNText>> },
): React.JSX.Element {
  return (
    <RNText
      {...props}
      maxFontSizeMultiplier={props.maxFontSizeMultiplier ?? MAX_FONT_SIZE_MULTIPLIER}
    />
  );
}

export function TextInput(
  props: TextInputProps & { ref?: Ref<ComponentRef<typeof RNTextInput>> },
): React.JSX.Element {
  return (
    <RNTextInput
      {...props}
      maxFontSizeMultiplier={props.maxFontSizeMultiplier ?? MAX_FONT_SIZE_MULTIPLIER}
    />
  );
}
