import React, {useState} from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  UserRound,
  Mail,
  Wallet,
  BriefcaseBusiness,
  Star,
  ArrowLeftRight,
} from 'lucide-react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

const {width} = Dimensions.get('window');
const HORIZONTAL_PADDING = 25;

const COLORS = {
  red: '#F3263D',
  redLight: '#FF5140',
  navy: '#101C4B',
  muted: '#858B9D',
  surface: '#F3F5FC',
  white: '#FFFFFF',
};

const requests = [
  {
    name: 'Agnes Cela',
    detail: 'requests money',
    amount: '1,500.00 ALL',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces',
  },
  {
    name: 'New traffic fine',
    detail: 'to pay for',
    amount: '4,952.73 ALL',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=faces',
  },
];

function Header({activeTab, setActiveTab}: any) {
  return (
    <LinearGradient
      colors={['#FF523F', '#F3263D', '#E91D43']}
      locations={[0, 0.48, 1]}
      style={styles.header}>
      <View style={styles.statusBar}>
        <Text style={styles.time}>9:41</Text>
        <View style={styles.statusIcons}>
          <View style={styles.signalBars}>
            {[8, 11, 14, 18].map((h, i) => (
              <View key={i} style={[styles.signalBar, {height: h}]} />
            ))}
          </View>
          <Text style={styles.wifi}>⌁</Text>
          <View style={styles.battery} />
        </View>
      </View>

      <View style={styles.headerActions}>
        <TouchableOpacity style={styles.headerIcon} activeOpacity={0.8}>
          <UserRound color="white" size={27} strokeWidth={2.2} />
        </TouchableOpacity>
        <Image
          source={{uri: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=180&h=180&fit=crop'}}
          style={styles.headerPromo}
        />
        <TouchableOpacity style={styles.headerIcon} activeOpacity={0.8}>
          <Mail color="white" size={27} strokeWidth={2.1} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        {['Overview', 'Transactions', 'Budget'].map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
            style={styles.tabButton}>
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
            {activeTab === tab && <View style={styles.activeTabDot} />}
          </TouchableOpacity>
        ))}
      </View>
    </LinearGradient>
  );
}

function RequestCard({item}: {item: (typeof requests)[number]}) {
  return (
    <View style={styles.requestCard}>
      <View style={styles.requestTextWrap}>
        <Text style={styles.requestName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.requestDetail}>{item.detail}</Text>
        <Text style={styles.requestAmount}>{item.amount}</Text>
      </View>
      <Image source={{uri: item.avatar}} style={styles.requestAvatar} />
    </View>
  );
}

function AccountCard({
  title,
  amount,
  currency,
  subtitle,
  type,
}: {
  title: string;
  amount: string;
  currency: string;
  subtitle?: string;
  type: 'wallet' | 'travel';
}) {
  return (
    <View style={styles.accountCard}>
      <LinearGradient
        colors={['#FF5361', '#E71942']}
        style={styles.accountIcon}>
        {type === 'wallet' ? (
          <Wallet color="white" size={32} strokeWidth={1.9} />
        ) : (
          <BriefcaseBusiness color="white" size={31} strokeWidth={1.9} />
        )}
      </LinearGradient>
      <Text style={styles.accountTitle}>{title}</Text>
      <Text style={styles.accountAmount}>
        {amount} <Text style={styles.accountCurrency}>{currency}</Text>
      </Text>
      {type === 'wallet' ? (
        <>
          <View style={styles.bankCardImage}>
            <LinearGradient
              colors={['#063D4D', '#37A6B5', '#DCE8E7']}
              style={styles.bankCardGradient}>
              <Text style={styles.visa}>VISA</Text>
            </LinearGradient>
          </View>
          <Text style={styles.overdraftLabel}>Available overdraft</Text>
          <Text style={styles.overdraftAmount}>200,000.00 ALL</Text>
        </>
      ) : (
        <Text style={styles.accountSubtitle}>{subtitle}</Text>
      )}
    </View>
  );
}

function BottomNavigation({active, setActive}: any) {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.navItem} onPress={() => setActive('finance')}>
        <View style={[styles.navIconCircle, active === 'finance' && styles.navIconActive]}>
          <BriefcaseBusiness
            size={25}
            color={active === 'finance' ? '#E91F45' : COLORS.navy}
            strokeWidth={2.2}
          />
        </View>
        <Text style={[styles.navLabel, active === 'finance' && styles.navLabelActive]}>
          My finance
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.transferButton} activeOpacity={0.85}>
        <ArrowLeftRight color={COLORS.navy} size={34} strokeWidth={2.1} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => setActive('products')}>
        <View style={styles.navIconCircle}>
          <Star
            size={25}
            color={active === 'products' ? '#E91F45' : COLORS.navy}
            strokeWidth={2.1}
          />
        </View>
        <Text style={[styles.navLabel, active === 'products' && styles.navLabelActive]}>
          Products
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function BankDashboardScreen() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [activeNav, setActiveNav] = useState('finance');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="#FF523F" />
      <View style={styles.screen}>
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        <View style={styles.dashboardSurface}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.requestsRow}>
              {requests.map((item, index) => (
                <RequestCard item={item} key={`${item.name}-${index}`} />
              ))}
            </ScrollView>

            <View style={styles.balanceRow}>
              <View style={styles.balanceColumn}>
                <Text style={styles.balanceLabel}>My balance</Text>
                <Text style={styles.balanceValue}>
                  175,160<Text style={styles.decimal}>.03</Text>{' '}
                  <Text style={styles.balanceCurrency}>ALL</Text>
                </Text>
              </View>
              <View style={styles.balanceColumn}>
                <Text style={styles.balanceLabel}>Available balance</Text>
                <Text style={styles.balanceValue}>
                  375,160<Text style={styles.decimal}>.03</Text>{' '}
                  <Text style={styles.balanceCurrency}>ALL</Text>
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Accounts</Text>
            <View style={styles.accountsRow}>
              <AccountCard
                title="Salary account"
                amount="100,400.25"
                currency="ALL"
                type="wallet"
              />
              <AccountCard
                title="Travel EUR\naccount"
                amount="403.82"
                currency="EUR"
                subtitle="50,000.00 ALL"
                type="travel"
              />
            </View>
          </ScrollView>
        </View>

        <BottomNavigation active={activeNav} setActive={setActiveNav} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: '#F7F8FC'},
  screen: {flex: 1, backgroundColor: '#F3F5FC'},
  header: {
    height: 330,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 7,
    zIndex: 1,
  },
  statusBar: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 64,
  },
  time: {color: '#FFF', fontSize: 17, fontWeight: '700', letterSpacing: 0.2},
  statusIcons: {flexDirection: 'row', alignItems: 'center', gap: 7},
  signalBars: {height: 20, flexDirection: 'row', alignItems: 'flex-end', gap: 2},
  signalBar: {width: 3, backgroundColor: '#FFF', borderRadius: 2},
  wifi: {color: '#FFF', fontSize: 22, fontWeight: '700', transform: [{rotate: '90deg'}]},
  battery: {
    width: 25,
    height: 12,
    borderWidth: 1.7,
    borderColor: '#FFF',
    borderRadius: 3,
    marginLeft: 1,
  },
  headerActions: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerIcon: {
    width: 72,
    height: 72,
    borderRadius: 23,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerPromo: {width: 74, height: 74, borderRadius: 23},
  notificationDot: {
    position: 'absolute',
    right: 17,
    top: 16,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFF',
  },
  tabs: {
    marginTop: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  tabButton: {height: 50, minWidth: 95, alignItems: 'center', justifyContent: 'center'},
  tabText: {fontSize: 17, fontWeight: '700', color: 'rgba(255,255,255,0.48)'},
  activeTabText: {color: '#FFF'},
  activeTabDot: {
    position: 'absolute',
    bottom: -24,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.navy,
  },
  dashboardSurface: {
    flex: 1,
    marginTop: -1,
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    overflow: 'hidden',
    zIndex: 2,
  },
  scrollContent: {paddingBottom: 120},
  requestsRow: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 48,
    paddingBottom: 14,
    gap: 16,
  },
  requestCard: {
    width: Math.min(width * 0.66, 350),
    height: 150,
    borderRadius: 27,
    backgroundColor: '#F8F9FD',
    paddingHorizontal: 23,
    paddingTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    shadowColor: '#9DA5BA',
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 5,
  },
  requestTextWrap: {flex: 1, paddingRight: 8},
  requestName: {fontSize: 17, color: COLORS.navy, fontWeight: '500'},
  requestDetail: {fontSize: 15, color: COLORS.muted, marginTop: 10},
  requestAmount: {fontSize: 19, fontWeight: '800', color: COLORS.navy, marginTop: 21},
  requestAvatar: {
    width: 65,
    height: 65,
    borderRadius: 33,
    marginTop: -32,
    marginRight: 0,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  balanceRow: {
    flexDirection: 'row',
    paddingHorizontal: HORIZONTAL_PADDING,
    marginTop: 44,
    justifyContent: 'space-between',
  },
  balanceColumn: {width: '49%'},
  balanceLabel: {fontSize: 15, color: '#858B9D', marginBottom: 10},
  balanceValue: {fontSize: width < 380 ? 23 : 27, color: COLORS.navy, fontWeight: '700', letterSpacing: -0.7},
  decimal: {fontSize: 14, fontWeight: '700'},
  balanceCurrency: {fontSize: 14, fontWeight: '600', letterSpacing: 0},
  sectionTitle: {
    marginTop: 62,
    marginHorizontal: HORIZONTAL_PADDING,
    color: COLORS.navy,
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  accountsRow: {
    flexDirection: 'row',
    paddingHorizontal: HORIZONTAL_PADDING,
    gap: 20,
    marginTop: 55,
  },
  accountCard: {
    flex: 1,
    minHeight: 290,
    backgroundColor: '#F8F9FD',
    borderRadius: 27,
    paddingHorizontal: 20,
    paddingTop: 67,
    shadowColor: '#A6AEC2',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.09,
    shadowRadius: 22,
    elevation: 4,
  },
  accountIcon: {
    position: 'absolute',
    top: -25,
    left: 20,
    width: 75,
    height: 75,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#E51E43',
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  accountTitle: {fontSize: 17, color: COLORS.navy, fontWeight: '500', lineHeight: 22},
  accountAmount: {fontSize: 17, color: COLORS.navy, fontWeight: '800', marginTop: 24},
  accountCurrency: {fontSize: 13, fontWeight: '700'},
  bankCardImage: {
    width: 78,
    height: 49,
    borderRadius: 7,
    overflow: 'hidden',
    marginTop: 26,
  },
  bankCardGradient: {flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 5},
  visa: {fontSize: 10, color: '#FFF', fontWeight: '900', fontStyle: 'italic'},
  overdraftLabel: {fontSize: 14, color: '#A1A6B4', marginTop: 24},
  overdraftAmount: {fontSize: 13, color: '#B1B6C2', marginTop: 5},
  accountSubtitle: {fontSize: 15, color: '#8D93A3', marginTop: 15},
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 104,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingBottom: 8,
    zIndex: 5,
    shadowColor: '#6E7893',
    shadowOffset: {width: 0, height: -7},
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 18,
  },
  navItem: {width: '31%', alignItems: 'center', justifyContent: 'center', paddingTop: 9},
  navIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIconActive: {backgroundColor: '#FCE8EC'},
  navLabel: {fontSize: 13, color: '#A0A4B0', marginTop: 3},
  navLabelActive: {color: '#D9274A', fontWeight: '600'},
  transferButton: {
    position: 'absolute',
    alignSelf: 'center',
    top: -35,
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#F5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7B849A',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.13,
    shadowRadius: 15,
    elevation: 8,
  },
});
