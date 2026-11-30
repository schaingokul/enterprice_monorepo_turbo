import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

const AVATAR_URI = 'https://i.pravatar.cc/160?img=47';

type TransactionCardProps = {
  title: string;
  subtitle: string;
  amount: string;
  avatar?: boolean;
};

const TransactionCard: React.FC<TransactionCardProps> = ({
  title,
  subtitle,
  amount,
  avatar = false,
}) => {
  return (
    <View style={styles.transactionCard}>
      <View style={styles.cardTextContent}>
        <Text numberOfLines={1} style={styles.cardTitle}>
          {title}
        </Text>

        <Text numberOfLines={1} style={styles.cardSubtitle}>
          {subtitle}
        </Text>

        <Text numberOfLines={1} style={styles.cardAmount}>
          {amount}
        </Text>
      </View>

      {avatar ? (
        <View style={styles.avatarShadow}>
          <Image
            source={{ uri: AVATAR_URI }}
            style={styles.avatar}
            resizeMode="cover"
          />
        </View>
      ) : null}
    </View>
  );
};

const FinanceOverviewScreen: React.FC = () => {
  const { width } = useWindowDimensions();

  // Leaves enough room for the next card to peek into view.
  const cardWidth = Math.min(width - 72, 390);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#ED252D" barStyle="light-content" />

      <View style={styles.screen}>
        {/* Red header */}
        <View style={styles.header}>
          <View style={styles.tabs}>
            <View style={styles.tab}>
              <Text style={styles.activeTabText}>Overview</Text>
            </View>

            <View style={styles.tab}>
              <Text style={styles.inactiveTabText}>Transactions</Text>
            </View>

            <View style={styles.tab}>
              <Text style={styles.inactiveTabText}>Budget</Text>
            </View>
          </View>
        </View>

        {/* Main white panel */}
        <View style={styles.mainPanel}>
          {/* Raised curved notch */}
          <View style={styles.notch}>
            <View style={styles.notchDot} />
          </View>

          {/* Horizontal transaction cards */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsContainer}
            decelerationRate="fast"
            snapToInterval={cardWidth + 24}
            snapToAlignment="start"
          >
            <View style={{ width: cardWidth }}>
              <TransactionCard
                title="Agnes Cela"
                subtitle="requests money"
                amount="1,500.00 ALL"
                avatar
              />
            </View>

            <View style={{ width: cardWidth }}>
              <TransactionCard
                title="New traffic fines"
                subtitle="to pay for"
                amount="4,952.73 ALL"
              />
            </View>

            <View style={{ width: cardWidth }}>
              <TransactionCard
                title="Monthly expenses"
                subtitle="pending payment"
                amount="2,350.00 ALL"
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ED252D',
  },

  screen: {
    flex: 1,
    backgroundColor: '#ED252D',
  },

  header: {
    height: 150,
    backgroundColor: '#ED252D',
    paddingTop: 22,
  },

  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 22,
  },

  tab: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  activeTabText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.1,
  },

  inactiveTabText: {
    color: 'rgba(255,255,255,0.58)',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.1,
  },

  mainPanel: {
    flex: 1,
    marginTop: -39,
    backgroundColor: '#F8F9FD',
    borderTopLeftRadius: 44,
    borderTopRightRadius: 44,
    overflow: 'visible',
    paddingTop: 65,
  },

  notch: {
    position: 'absolute',
    top: -39,
    left: '18%',
    width: 104,
    height: 78,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    borderBottomLeftRadius: 42,
    borderBottomRightRadius: 42,
    backgroundColor: '#F8F9FD',
    alignItems: 'center',
    paddingTop: 11,
  },

  notchDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#C91F2B',
  },

  cardsContainer: {
    paddingLeft: 52,
    paddingRight: 28,
    paddingBottom: 24,
    gap: 24,
  },

  transactionCard: {
    width: '100%',
    minHeight: 180,
    backgroundColor: '#FFFFFF',
    borderRadius: 27,
    paddingHorizontal: 28,
    paddingTop: 27,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',

    shadowColor: '#27334D',
    shadowOffset: {
      width: 0,
      height: 9,
    },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 4,
  },

  cardTextContent: {
    flex: 1,
    paddingRight: 8,
  },

  cardTitle: {
    color: '#182443',
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 14,
  },

  cardSubtitle: {
    color: '#7B8295',
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 26,
  },

  cardAmount: {
    color: '#14213F',
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: 0.1,
  },

  avatarShadow: {
    width: 78,
    height: 78,
    borderRadius: 39,
    marginTop: -34,
    marginRight: 0,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#1D2943',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },

  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
  },
});

export default FinanceOverviewScreen;
