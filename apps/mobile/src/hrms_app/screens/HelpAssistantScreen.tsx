import React, { useState } from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowUp,
  ArrowUpRight,
  Bell,
  CircleHelp,
  Headphones,
  RotateCcw,
  UserRound,
  WalletCards,
} from 'lucide-react-native';

const COLORS = {
  ink: '#111411',
  black: '#080a08',
  lime: '#c9ed24',
  limeDark: '#b9df12',
  canvas: '#b5beb6',
  card: '#f7f8f5',
  mutedCard: '#929c93',
  mutedText: '#6d766f',
  white: '#ffffff',
};

const quickActions = [
  { label: "Where's my\norder?", prompt: 'Where is my order?', Icon: ArrowUpRight },
  { label: 'Item\nreturn', prompt: 'I need to return an item.', Icon: RotateCcw },
  { label: 'Payments\n& points', prompt: 'I have a question about payments and points.', Icon: WalletCards },
  { label: 'Talk to\na human', prompt: 'Please connect me to a support agent.', Icon: Headphones, muted: true },
];

export default function HelpAssistantScreen(): React.JSX.Element {
  const [message, setMessage] = useState('');
  const [sentMessage, setSentMessage] = useState('');

  const sendMessage = (): void => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    setSentMessage(trimmedMessage);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />
      <View style={styles.deviceFrame}>
        <View style={styles.screen}>
          <View style={styles.statusBar}>
            <Text style={styles.statusTime}>14:20</Text>
            <View style={styles.statusIcons}>
              <View style={styles.signalMark} />
              <View style={styles.battery}>
                <View style={styles.batteryLevel} />
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.greetingCard}>
              <View style={styles.assistantHeader}>
                <View style={styles.assistantIdentity}>
                  <View style={styles.assistantIcon}>
                    <CircleHelp size={17} color={COLORS.lime} strokeWidth={2.5} />
                  </View>
                  <View>
                    <Text style={styles.assistantName}>Lemon AI</Text>
                    <Text style={styles.onlineLabel}>online</Text>
                  </View>
                </View>
                <View style={styles.headerActions}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Open profile"
                    style={styles.headerIconButton}
                  >
                    <UserRound size={15} color={COLORS.ink} />
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Notifications"
                    style={styles.headerIconButton}
                  >
                    <Bell size={15} color={COLORS.ink} />
                  </Pressable>
                </View>
              </View>
              <Text style={styles.greeting}>Hi, Emily!</Text>
              <Text style={styles.greetingQuestion}>How can I help?</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="View active order 48213"
              style={styles.orderCard}
            >
              <View style={styles.orderTopRow}>
                <Text style={styles.orderEyebrow}>Active order</Text>
                <Text style={styles.orderStatus}>On the way</Text>
              </View>
              <Text style={styles.orderNumber}>#48213</Text>
              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
                <View style={styles.progressDot} />
              </View>
            </Pressable>

            <View style={styles.quickActions}>
              {quickActions.map(({ label, prompt, Icon, muted }) => (
                <Pressable
                  key={label}
                  accessibilityRole="button"
                  accessibilityLabel={label.replace('\n', ' ')}
                  onPress={() => setMessage(prompt)}
                  style={({ pressed }) => [
                    styles.quickAction,
                    muted && styles.quickActionMuted,
                    pressed && styles.quickActionPressed,
                  ]}
                >
                  <View style={[styles.quickActionIcon, muted && styles.quickActionIconMuted]}>
                    <Icon size={13} color={muted ? '#d7ddd7' : COLORS.ink} strokeWidth={2.3} />
                  </View>
                  <Text style={[styles.quickActionLabel, muted && styles.quickActionLabelMuted]}>
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>

            {sentMessage ? (
              <View style={styles.sentMessage}>
                <Text style={styles.sentMessageLabel}>You asked</Text>
                <Text style={styles.sentMessageText}>{sentMessage}</Text>
              </View>
            ) : null}

            <View style={styles.spacer} />

            <View style={styles.composer}>
              <TextInput
                accessibilityLabel="Describe your issue"
                value={message}
                onChangeText={setMessage}
                onSubmitEditing={sendMessage}
                placeholder="Describe your issue..."
                placeholderTextColor={COLORS.mutedText}
                returnKeyType="send"
                style={styles.input}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Send message"
                onPress={sendMessage}
                style={({ pressed }) => [styles.sendButton, pressed && styles.sendButtonPressed]}
              >
                <ArrowUp size={17} color={COLORS.ink} strokeWidth={2.5} />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  deviceFrame: {
    flex: 1,
    marginHorizontal: 4,
    marginBottom: 3,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: COLORS.black,
    borderRadius: 28,
    backgroundColor: COLORS.canvas,
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  statusBar: {
    height: 24,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusTime: {
    color: COLORS.ink,
    fontSize: 9,
    fontWeight: '700',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  signalMark: {
    width: 8,
    height: 6,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: COLORS.ink,
    transform: [{ rotate: '45deg' }],
  },
  battery: {
    width: 15,
    height: 7,
    borderWidth: 1,
    borderColor: COLORS.ink,
    borderRadius: 2,
    padding: 1,
  },
  batteryLevel: {
    width: '72%',
    height: '100%',
    borderRadius: 1,
    backgroundColor: COLORS.ink,
  },
  content: {
    flex: 1,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  greetingCard: {
    minHeight: 122,
    padding: 11,
    borderRadius: 15,
    backgroundColor: COLORS.lime,
  },
  assistantHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  assistantIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  assistantIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: COLORS.ink,
  },
  assistantName: {
    color: COLORS.ink,
    fontSize: 10,
    fontWeight: '700',
  },
  onlineLabel: {
    marginTop: 1,
    color: '#48531a',
    fontSize: 8,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 5,
  },
  headerIconButton: {
    width: 25,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: COLORS.card,
  },
  greeting: {
    color: COLORS.ink,
    fontSize: 18,
    lineHeight: 21,
    fontWeight: '500',
  },
  greetingQuestion: {
    color: COLORS.ink,
    fontSize: 18,
    lineHeight: 21,
    fontWeight: '700',
  },
  orderCard: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 10,
    borderRadius: 14,
    backgroundColor: COLORS.ink,
  },
  orderTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderEyebrow: {
    color: '#bdc3bd',
    fontSize: 8,
  },
  orderStatus: {
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 9,
    backgroundColor: COLORS.lime,
    color: COLORS.ink,
    fontSize: 7,
    fontWeight: '700',
  },
  orderNumber: {
    marginTop: 4,
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  progressTrack: {
    height: 3,
    marginTop: 8,
    borderRadius: 2,
    backgroundColor: '#4b514c',
  },
  progressFill: {
    width: '55%',
    height: '100%',
    borderRadius: 2,
    backgroundColor: COLORS.lime,
  },
  progressDot: {
    position: 'absolute',
    top: -1,
    left: '55%',
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.white,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 6,
    marginTop: 7,
  },
  quickAction: {
    width: '49%',
    minHeight: 72,
    padding: 8,
    borderRadius: 13,
    backgroundColor: COLORS.card,
  },
  quickActionMuted: {
    backgroundColor: COLORS.mutedCard,
  },
  quickActionPressed: {
    opacity: 0.75,
  },
  quickActionIcon: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#eef0ec',
  },
  quickActionIconMuted: {
    backgroundColor: '#a7b0a8',
  },
  quickActionLabel: {
    marginTop: 7,
    color: COLORS.ink,
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
  },
  quickActionLabelMuted: {
    color: '#e4e8e3',
  },
  sentMessage: {
    alignSelf: 'flex-end',
    maxWidth: '85%',
    marginTop: 9,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: COLORS.lime,
  },
  sentMessageLabel: {
    marginBottom: 2,
    color: '#515e1b',
    fontSize: 8,
    fontWeight: '600',
  },
  sentMessageText: {
    color: COLORS.ink,
    fontSize: 11,
  },
  spacer: {
    flex: 1,
    minHeight: 18,
  },
  composer: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingLeft: 11,
    paddingRight: 4,
    borderRadius: 24,
    backgroundColor: COLORS.card,
  },
  input: {
    flex: 1,
    paddingVertical: 8,
    color: COLORS.ink,
    fontSize: 11,
  },
  sendButton: {
    width: 33,
    height: 33,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
    backgroundColor: COLORS.lime,
  },
  sendButtonPressed: {
    backgroundColor: COLORS.limeDark,
  },
});
