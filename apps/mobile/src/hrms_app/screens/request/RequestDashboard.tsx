import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ViewStyle,

  TouchableWithoutFeedback,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RequestDashboardCard from './RequestDashboardCard';
import LinearGradient from 'react-native-linear-gradient';
import { Animated } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {Ionicons} from '@react-native-vector-icons/ionicons';

import { BlurView } from '@react-native-community/blur';
import { getHrmsModal } from '../../modal/service/HrmsModal';


export type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

export type RequestTile = {
  id: string;
  title: string;
  subtitle?: string;
  /** Use a short symbol, emoji, or initials. A custom React element can also be supplied. */
  icon?: IoniconName;
  iconColor?: string;
  value?: string | number;
  change?: string;
  changeColor?: string;
  backgroundColor?: string;
  disabled?: boolean;
};

export type RequestDashboardProps = {
  /** Main screen heading. Example: "Requests", "My Dashboard", or "Attendance". */
  title?: string;
  /** Small text in the top-right pill. */
  detailsLabel?: string;
  /** Main figure shown beside the chart heading. Example: "+49.51%" or "12 requests". */
  summaryValue?: string;
  summaryCaption?: string;
  tiles?: RequestTile[];
  onDetailsPress?: () => void;
  onTilePress?: (tile: RequestTile) => void;
  /** Optional text shown above the tiles. */
  tilesHeading?: string;
  style?: ViewStyle;
};
export const requestItems: RequestTile[] = [
  {
    id: 'leave',
    title: 'Leave',
    subtitle: 'Leave Request',
    icon: 'airplane-outline',
    iconColor: '#4B8BC8',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'permission',
    title: 'Permission',
    subtitle: 'Permission Request',
    icon: 'time-outline',
    iconColor: '#D6A33A',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'on-duty',
    title: 'On Duty',
    subtitle: 'Official Duty',
    icon: 'car-sport-outline',
    iconColor: '#399A85',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'manual-punch',
    title: 'Manual Punch',
    subtitle: 'Attendance Correction',
    icon: 'finger-print-outline',
    iconColor: '#8A70C4',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'shift-change',
    title: 'Shift Change',
    subtitle: 'Shift Modification',
    icon: 'repeat-outline',
    iconColor: '#D68B54',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'work-from-home',
    title: 'Work From Home',
    subtitle: 'Remote Work Request',
    icon: 'home-outline',
    iconColor: '#4B9B91',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'overtime',
    title: 'Overtime',
    subtitle: 'Overtime Approval',
    icon: 'hourglass-outline',
    iconColor: '#C18B45',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'comp-off',
    title: 'Comp Off',
    subtitle: 'Compensatory Leave',
    icon: 'sparkles-outline',
    iconColor: '#7A83C9',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  {
    id: 'attendance-regularization',
    title: 'Attendance',
    subtitle: 'Regularization',
    icon: 'clipboard-outline',
    iconColor: '#4595B5',
    value: 280,
    change: '12',
    changeColor: '#62B78B',
  },
  // {
  //   id: 'overtimes',
  //   title: 'Overtime',
  //   subtitle: 'Overtime Approval',
  //   icon: 'hourglass-outline',
  //   iconColor: '#C18B45',
  //   value: 280,
  //   change: '12',
  //   changeColor: '#62B78B',
  // },
  // {
  //   id: 'comp-offs',
  //   title: 'Comp Off',
  //   subtitle: 'Compensatory Leave',
  //   icon: 'sparkles-outline',
  //   iconColor: '#7A83C9',
  //   value: 280,
  //   change: '12',
  //   changeColor: '#62B78B',
  // },
  // {
  //   id: 'attendance-regularizations',
  //   title: 'Attendance',
  //   subtitle: 'Regularization',
  //   icon: 'clipboard-outline',
  //   iconColor: '#4595B5',
  //   value: 280,
  //   change: '12',
  //   changeColor: '#62B78B',
  // },
];

function RequestTileCard({
  tile,
  onPress,
    index = 0,
}: {
  tile: RequestTile;
  onPress?: () => void;
   index?: number;
}) {
  // const iconNode = tile.icon ?? tile.title.slice(0, 1).toUpperCase();
  const iconNode = tile.icon
  // Stagger each tile and spring it forward into view.
  const entrance = useRef(new Animated.Value(0)).current;

useFocusEffect(
    useCallback(() => {
      // Reset each tile whenever the screen becomes active.
      entrance.setValue(0);

      const animation = Animated.sequence([
        Animated.delay(index * 130),
        Animated.spring(entrance, {
          toValue: 1,
          friction: 5,
          tension: 75,
          useNativeDriver: true,
        }),
      ]);

      animation.start();

      return () => {
        animation.stop();
      };
    }, [entrance, index]),
  );

  const animatedStyle = {
    opacity: entrance,
    transform: [
      { perspective: 700 },
      {
        rotateX: entrance.interpolate({
          inputRange: [0, 1],
          outputRange: ['-65deg', '0deg'],
        }),
      },
      {
        scale: entrance.interpolate({
          inputRange: [0, 0.8, 1],
          outputRange: [0.72, 1.06, 1],
        }),
      },
      {
        translateY: entrance.interpolate({
          inputRange: [0, 1],
          outputRange: [24, 0],
        }),
      },
    ],
  };
  
  return (
    <Animated.View style={animatedStyle}>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={tile.title}
      disabled={tile.disabled || !onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor: tile.backgroundColor ?? '#FFFFFF' },
        pressed && !tile.disabled ? styles.tilePressed : null,
        tile.disabled ? styles.tileDisabled : null,
      ]}
    >
      <View style={[styles.tileIcon, { backgroundColor: `${tile.iconColor ?? '#6C8DA8'}14` }]}>
        {typeof iconNode === 'string' || typeof iconNode === 'number' ? (
          <Text style={[styles.tileIconText, { color: tile.iconColor ?? '#6C8DA8' }]}>
            <Ionicons
  name={iconNode}
  size={22}
  color={tile.iconColor}
/>
          </Text>
        ) : iconNode}
      </View>
      <Text numberOfLines={1} style={styles.tileTitle}>{tile.title}</Text>
      {tile.subtitle ? <Text numberOfLines={1} style={styles.tileSubtitle}>{tile.subtitle}</Text> : null}
      {tile.value || tile.change ? (
        <View style={styles.tileFooter}>
          {tile.value ? <Text style={styles.tileValue}>{tile.value}</Text> : <View />}
           <Text style={styles.tileValues}> / </Text>
          {tile.change ? (
            <Text style={[styles.tileChange, { color: tile.changeColor ?? '#62B78B' }]}>
              {tile.change}
            </Text>
          ) : null}
        </View>
      ) : null}
    </Pressable>
    </Animated.View>
  );
}

export default function RequestDashboard({
  title="Requests",
  detailsLabel = 'View Details',
  summaryValue = '12',
  summaryCaption = 'Requests',

  tiles = requestItems,
  onDetailsPress,
  onTilePress,
  tilesHeading,
  style,
}: RequestDashboardProps) {


  // 1. State to hold the currently clicked tile for the bottom sheet
  const [selectedTile, setSelectedTile] = useState<RequestTile | null>(null);

  
  const handleTileClick = async (tile: RequestTile) => {
    // setSelectedTile(tile);
    onTilePress?.(tile);
    
      const data = {
    referenceNumber: 'LR-2026-00125',
    tile
  };

 await getHrmsModal().open('leave-submitted', data);
  };

  const closeBottomSheet = () => {
    setSelectedTile(null);
  };
  
  return (
     <LinearGradient
     colors={[
      
       '#8DA9C4', // Steel Blue
       '#CFE3F3', // Ice Blue
       '#F4F8FB', // Snow White Blue
     ]}
     locations={[0, 0.25, 0.5, 0.75, 1]}
     start={{ x: 0, y: 0 }}
     end={{ x: 1, y: 1 }}
     style={styles.gradient}
   >
    {/* // <LinearGradient 
    //   colors={[
    //     'rgb(198, 96, 96)',   // Soft Blush (100% opacity)
    //     'rgba(255, 208, 168, 0.65)', // Soft Apricot (65% opacity)
    //     'rgba(244, 185, 66, 0.35)',  // Sunbeam Gold (35% opacity)
    //   ]}
    //   locations={[0, 0.55, 1]}
    //   start={{ x: 0, y: 0 }}
    //   end={{ x: 1, y: 1 }}
    //   style={styles.gradient}
    // >
    */}
    
    <SafeAreaView edges={["top", "bottom"]} >
    <ScrollView
     style={[style]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
        
     <View style={styles.screenHeader}>
      <View style={styles.headerIconButton}>
        {/* <Text style={styles.headerIcon}>‹</Text> */}
        <Ionicons
        name="refresh-outline"
        size={12}
        color="#202729"
        style={styles.headerIcon}
      />
      </View>

      <Text style={styles.screenTitle}>{title}</Text>

      <View style={styles.headerIconButton}>
        <Text style={styles.infoIcon}>ⓘ</Text>
      </View>
    </View>

  

      <View style={styles.summaryCard}>
           <RequestDashboardCard
            title="Requests"
            subtitle="of Current Week"
            topMetric={{
                label: 'Requests Last Week',
                value: '280',
                icon: 'tag',
            }}
            bottomMetric={{
                label: 'Requests Pending',
                value: '28',
                icon: 'pie',
            }}
            />
      </View>

      {tilesHeading ? <Text style={styles.tilesHeading}>{tilesHeading}</Text> : null}
      <View style={styles.tileGrid}>
        {tiles.map((tile, index) => (
          <View key={tile.id} style={styles.tileCell}>
            <RequestTileCard index={index} tile={tile} onPress={() => handleTileClick(tile)} />
          </View>
        ))}
      </View>

      {/* 2. Bottom Sheet Popup Modal */}
      <Modal
        visible={!!selectedTile}
        transparent
        animationType="slide"
        onRequestClose={closeBottomSheet}
      >
    <View style={styles.modalBackdrop}>
         {/* Background Blur */}
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="dark"
          blurAmount={2}
          reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.15)"
        />
        <TouchableWithoutFeedback onPress={closeBottomSheet}>
        
            <TouchableWithoutFeedback>
              <View style={styles.bottomSheet}>
                {/* Drag Handle Indicator */}
                <View style={styles.sheetHandle} />

                {selectedTile && (
                  <>
                    <View style={styles.sheetHeader}>
                      <View
                        style={[
                          styles.sheetIconCircle,
                          { backgroundColor: `${selectedTile.iconColor ?? '#6C8DA8'}18` },
                        ]}
                      >
                        {selectedTile.icon && (
                          <Ionicons
                            name={selectedTile.icon}
                            size={28}
                            color={selectedTile.iconColor ?? '#6C8DA8'}
                          />
                        )}
                      </View>
                      <View style={styles.sheetTitleBlock}>
                        <Text style={styles.sheetTitle}>{selectedTile.title}</Text>
                        {selectedTile.subtitle ? (
                          <Text style={styles.sheetSubtitle}>{selectedTile.subtitle}</Text>
                        ) : null}
                      </View>
                      <Pressable onPress={closeBottomSheet} style={styles.closeButton}>
                        <Ionicons name="close" size={20} color="#666666" />
                      </Pressable>
                    </View>

                    {/* Example Stats / Content Area */}
                    <View style={styles.sheetStatsRow}>
                      <View style={styles.sheetStatBox}>
                        <Text style={styles.sheetStatLabel}>Total Requests</Text>
                        <Text style={styles.sheetStatValue}>{selectedTile.value ?? 0}</Text>
                      </View>
                      <View style={styles.sheetStatBox}>
                        <Text style={styles.sheetStatLabel}>Pending / Active</Text>
                        <Text
                          style={[
                            styles.sheetStatValue,
                            { color: selectedTile.changeColor ?? '#62B78B' },
                          ]}
                        >
                          {selectedTile.change ?? 0}
                        </Text>
                      </View>
                    </View>

                    {/* Action Button */}
                    <Pressable
                      style={[
                        styles.primaryButton,
                        { backgroundColor: selectedTile.iconColor ?? '#C66060' },
                      ]}
                      onPress={() => {
                        // Add your navigation or form submission logic here
                        closeBottomSheet();
                      }}
                    >
                      <Text style={styles.primaryButtonText}>
                        Create New {selectedTile.title}
                      </Text>
                    </Pressable>
                  </>
                )}
              </View>
            </TouchableWithoutFeedback>
         
        </TouchableWithoutFeedback>
         </View>
      </Modal>
   
    </ScrollView>
    </SafeAreaView>
    
    </LinearGradient>
   
  );
}

const styles = StyleSheet.create({
    gradient: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: '#fee1e1',
  },
  content: {
    paddingHorizontal: 9,
    paddingTop: 13,
    paddingBottom: 24,
  },
  screenHeader: {
    minHeight: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 1,
    marginBottom: 8,
  },
  headerIconButton: {
  width: 40,
  height: 40,
  borderRadius: 20,
  alignItems: 'center',
  justifyContent: 'center',
  
},
headerIcon: {
  fontSize: 32,
  fontWeight: '400',
  color: '#fbfbfb',
  lineHeight: 36,
  textAlign: 'center',
},
infoIcon: {
  fontSize: 23,
  fontWeight: '500',
  color: '#feda0b',
  textAlign: 'center',
},

  screenTitle: {
    color: '#fbfbfb',
    textAlign:'center',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 2.5,
  },
  detailsPill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#F8EBCB',
  },
  detailsText: {
    color: '#C69B3E',
    fontSize: 8,
    fontWeight: '600',
  },
  summaryCard: {
    
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    marginBottom: 11,
    shadowColor: '#000000',
    shadowOpacity: 0.045,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 27,
  },
  summaryIcon: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#E5AF28',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  summaryIconText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  summaryCopy: {
    flex: 1,
  },
  summaryTitle: {
    color: '#343434',
    fontSize: 10,
    fontWeight: '600',
  },
  summarySubTitle: {
    color: '#A0A0A0',
    fontSize: 8,
    marginTop: 1,
  },
  summaryValue: {
    color: '#63B98C',
    fontSize: 9,
    fontWeight: '600',
    marginRight: 3,
  },
  trendArrow: {
    color: '#63B98C',
    fontSize: 13,
    marginRight: 22,
  },
  chart: {
    height: 151,
    marginTop: 9,
  },
  chartPlot: {
    flex: 1,
    position: 'relative',
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderColor: '#E8E8E8',
    marginLeft: 8,
    marginRight: 9,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E9E9E9',
  },
  barRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'stretch',
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barTrack: {
    height: '84%',
    width: 7,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  chartLabel: {
    position: 'absolute',
    bottom: -13,
    color: '#8F8F8F',
    fontSize: 7,
  },
  tilesHeading: {
    color: '#3B3B3B',
    fontSize: 12,
    fontWeight: '700',
    marginHorizontal: 2,
    marginBottom: 8,
  },
  tileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 9,
  },
  tileCell: {
    width: '32%',
    minWidth: '32%',
  },
  tile: {
    minHeight: 104,
    borderRadius: 14,
    paddingHorizontal: 6,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000000',
    shadowOpacity: 0.035,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  tilePressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  tileDisabled: {
    opacity: 0.55,
  },
  tileIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  tileIconText: {
    fontSize: 18,
    fontWeight: '700',
  },
  tileTitle: {
    color: '#333333',
    fontSize: 9,
    fontWeight: '600',
    textAlign: 'center',
  },
  tileSubtitle: {
    color: '#A0A0A0',
    fontSize: 8,
    marginTop: 2,
    textAlign: 'center',
  },
  tileFooter: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    paddingTop: 7,
  },
  tileValue: {
    color: '#d32424',
    fontSize: 8,
    fontWeight: '600',
  },
    tileValues: {
    color: '#616161',
    fontSize: 8,
    fontWeight: '600',
  },
  tileChange: {
    fontSize: 8,
    fontWeight: '600',
  },


  modalBackdrop: {
  flex: 1,
  justifyContent: 'flex-end',
},

backdropTouchable: {
  ...StyleSheet.absoluteFill,
  backgroundColor: 'rgba(0, 0, 0, 0.003)',
},
  /* Bottom Sheet Popup Styles */
  // modalBackdrop: {
  //   flex: 1,
  //   backgroundColor: 'rgba(0, 0, 0, 0.75)',
  //   justifyContent: 'flex-end',
  // },
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 34,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 10,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E0E0E0',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  sheetTitleBlock: {
    flex: 1,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
  },
  sheetSubtitle: {
    fontSize: 13,
    color: '#888888',
    marginTop: 2,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetStatsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  sheetStatBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  sheetStatLabel: {
    fontSize: 12,
    color: '#777777',
    marginBottom: 4,
  },
  sheetStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222222',
  },
  primaryButton: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});


export const RequestDashboardScreen:
  React.ComponentType<Record<string, unknown>> = () => {
    return <RequestDashboard />;
  };
