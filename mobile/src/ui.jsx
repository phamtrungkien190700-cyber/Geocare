import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { color, radius, space } from './theme';
const paths = {
  shield: 'M12 2 4 5v6c0 5 3.7 8.8 8 11 4.3-2.2 8-6 8-11V5z M12 7v8 M8 11h8',
  home: 'M3 10 12 3l9 7v10H3z M9 20v-7h6v7',
  pin: 'M20 9c0 6-8 12-8 12S4 15 4 9a8 8 0 0 1 16 0z M12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  plus: 'M4 4h16v16H4z M12 8v8 M8 12h8',
  bell: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 21h4',
  user: 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21v-2a8 6 0 0 1 16 0v2z',
  people: 'M9 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M2 21v-2a7 6 0 0 1 14 0v2 M17 4a3 3 0 0 1 0 6 M19 14a5 5 0 0 1 3 5v2',
  car: 'M4 16v3m16-3v3M3 11l2-6h14l2 6v5H3z M3 11h18 M6 14h2m8 0h2',
  bolt: 'M13 2 4 14h7l-1 8 10-13h-7z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'm14 6-6 6 6 6',
  check: 'm5 12 4 4L19 6',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'
};
export function Icon({
  name,
  tint = color.teal,
  size = 23
}) {
  return <Svg accessible={false} viewBox="0 0 24 24" width={size} height={size}><Path d={paths[name]} fill="none" stroke={tint} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
}
export function Page({
  children,
  footer
}) {
  return <SafeAreaView style={styles.page}><KeyboardAvoidingView style={styles.page} behavior={Platform.OS === "ios" ? "padding" : undefined}><ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">{children}</ScrollView>{footer}</KeyboardAvoidingView></SafeAreaView>;
}
export function Brand() {
  return <View style={styles.brand}>
    <View style={styles.mark}><Icon name="shield" tint={color.paper} size={28} /></View>
    <View style={styles.shrink}><Text style={styles.wordmark}>GeoCare</Text><Text style={styles.muted}>Luôn ở gần. Luôn sẻ chia.</Text></View>
  </View>;
}
export function Heading({
  title,
  text
}) {
  return <View style={styles.heading}><Text accessibilityRole="header" style={styles.title}>{title}</Text>{text && <Text style={styles.muted}>{text}</Text>}</View>;
}
export function Action({
  label,
  onPress,
  tone = 'teal',
  icon,
  busy,
  disabled
}) {
  const inactive = Boolean(busy || disabled);
  const tint = tone === 'soft' ? color.ink : color.paper;
  return <Pressable onPress={onPress} disabled={inactive} accessibilityRole="button" accessibilityState={{
    disabled: inactive,
    busy
  }} style={({
    pressed
  }) => [styles.action, {
    backgroundColor: tone === 'soft' ? color.mint : color[tone],
    opacity: inactive ? .65 : pressed ? .8 : 1
  }]}>
    {busy ? <ActivityIndicator color={tint} /> : icon && <Icon name={icon} tint={tint} />}<Text style={[styles.actionLabel, {
      color: tint
    }]}>{label}</Text>
  </Pressable>;
}
export function LinkButton({
  label,
  onPress,
  icon
}) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={styles.link}>{icon && <Icon name={icon} size={19} />}<Text style={styles.linkText}>{label}</Text></Pressable>;
}
export function Field({
  label,
  error,
  inputRef,
  ...props
}) {
  return <View style={styles.fieldGroup}><Text style={styles.label}>{label}</Text>
    <TextInput ref={inputRef} placeholderTextColor={color.muted} accessibilityLabel={error ? label + ". " + error : label} style={[styles.field, props.multiline && styles.multiline, error ? styles.invalid : undefined]} {...props} />
    {error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
  </View>;
}
export function Card({
  children
}) {
  return <View style={styles.card}>{children}</View>;
}
export function Choice({
  label,
  selected,
  onPress,
  checkbox = false
}) {
  return <Pressable accessibilityRole={checkbox ? 'checkbox' : 'button'} accessibilityState={checkbox ? {
    checked: selected
  } : {
    selected
  }} onPress={onPress} style={[styles.choice, selected && styles.selected]}>
    {selected && <Icon name="check" size={15} />}<Text style={styles.label}>{label}</Text>
  </Pressable>;
}
export const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: color.paper
  },
  body: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    padding: space.xl,
    paddingBottom: space.xxl,
    gap: space.lg
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    flexShrink: 1
  },
  mark: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: color.teal,
    alignItems: 'center',
    justifyContent: 'center'
  },
  wordmark: {
    fontSize: 29,
    fontFamily: 'InterBold',
    color: color.ink,
    letterSpacing: -.6
  },
  shrink: {
    flexShrink: 1
  },
  heading: {
    gap: space.xs
  },
  title: {
    fontSize: 28,
    fontFamily: 'InterBold',
    color: color.ink,
    letterSpacing: -.5
  },
  section: {
    fontSize: 20,
    fontFamily: 'InterBold',
    color: color.ink
  },
  label: {
    fontSize: 14,
    fontFamily: 'InterSemiBold',
    color: color.ink
  },
  text: {
    fontSize: 16,
    fontFamily: 'InterRegular',
    color: color.ink
  },
  muted: {
    fontSize: 14,
    fontFamily: 'InterRegular',
    lineHeight: 20,
    color: color.muted
  },
  action: {
    minHeight: 52,
    borderRadius: radius.card,
    paddingHorizontal: space.lg,
    paddingVertical: space.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: space.sm
  },
  actionLabel: {
    fontSize: 16,
    fontFamily: 'InterBold',
    flexShrink: 1,
    textAlign: 'center'
  },
  link: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs
  },
  linkText: {
    color: color.teal,
    fontFamily: 'InterSemiBold',
    fontSize: 15,
    flexShrink: 1
  },
  fieldGroup: {
    gap: space.xs
  },
  field: {
    borderWidth: 1,
    borderColor: color.line,
    borderRadius: radius.field,
    minHeight: 52,
    backgroundColor: color.field,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    fontSize: 16,
    fontFamily: 'InterRegular',
    color: color.ink
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top'
  },
  invalid: {
    borderColor: color.coral
  },
  error: {
    color: '#A22E20',
    fontSize: 14,
    fontFamily: 'InterRegular'
  },
  card: {
    padding: space.lg,
    backgroundColor: color.field,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: color.line,
    gap: space.sm
  },
  choice: {
    minHeight: 48,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    borderRadius: radius.field,
    borderColor: color.line,
    borderWidth: 1,
    backgroundColor: color.paper
  },
  selected: {
    backgroundColor: color.mint,
    borderColor: color.teal
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm
  }
});
