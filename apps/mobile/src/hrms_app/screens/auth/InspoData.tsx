import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {
  GestureHandlerRootView,
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import {SafeAreaView} from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface CanvasItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

// Absolute spatial positioning inside an extended canvas space
const CANVAS_ITEMS: CanvasItem[] = [
  {
    id: '1',
    title: 'Monolithic Titanium & Glass',
    category: 'TECH DESIGN',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    x: 40,
    y: 80,
    width: 220,
    height: 180,
  },
  {
    id: '2',
    title: 'Sculpted Silhouette AW26/27',
    category: 'DIOR AUTUMN',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    x: 280,
    y: 40,
    width: 200,
    height: 300,
  },
  {
    id: '3',
    title: 'Minimalist Hinge Architecture',
    category: 'HARDWARE',
    imageUrl: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80',
    x: 500,
    y: 120,
    width: 210,
    height: 200,
  },
  {
    id: '4',
    title: 'Tactile Tailoring & Texture',
    category: 'DIOR WINTER',
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
    x: 80,
    y: 300,
    width: 180,
    height: 250,
  },
  {
    id: '5',
    title: 'Futuristic Matte Anodization',
    category: 'MATERIALS',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    x: 280,
    y: 360,
    width: 230,
    height: 170,
  },
  {
    id: '6',
    title: 'Architectural Pleats',
    category: 'ATELIER',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    x: 530,
    y: 340,
    width: 190,
    height: 280,
  },
];

export const InspoCanvasScreen: React.FC = () => {

    const navigation = useNavigationEngine();
    
      
        const handleSignUp = async () => {
        console.log('========== PUSH TEST ==========');
        console.log('[LoginScreen] 1. Button clicked');
        console.log('[LoginScreen] 2. navigation object:', navigation);
        console.log('[LoginScreen] 3. push function:', navigation.push);
      
        try {
            const result = await navigation.navigate('AuthStack', {
        screen: 'inspo2',
      });
      
          console.log(
            '[LoginScreen] 4. PUSH RESULT:',
            result,
          );
        } catch (error) {
          console.error(
            '[LoginScreen] 4. PUSH ERROR:',
            error,
          );
        }
      
        console.log('========== PUSH TEST END ==========');
      };
  // Shared values for transformation tracking
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  // Zoom / Pinch gesture setup
  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      // Clamping scale between min zoom (0.35x) and max zoom (3x)
      const calculatedScale = savedScale.value * event.scale;
      scale.value = Math.min(Math.max(calculatedScale, 0.35), 3);
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });

  // Drag / Pan gesture setup
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = savedTranslateX.value + event.translationX;
      translateY.value = savedTranslateY.value + event.translationY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  // Combine Pinch and Pan gestures simultaneously
  const composedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

  // Dynamic Animated Style applied to the entire canvas container
  const animatedCanvasStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  return (
     <SafeAreaView edges={['bottom']} style={styles.Safecontainer}>
    <GestureHandlerRootView style={styles.flexContainer}>
      

      {/* Floating HUD Header */}
      <View style={styles.floatingHeader} pointerEvents="none">
        <Text style={styles.headerSubtitle}>AUTUMN / WINTER 26–27</Text>
        <Text style={styles.headerTitle}>Neo Atelier Canvas</Text>
      </View>

      {/* Interactive Map-like Canvas */}
      <GestureDetector gesture={composedGesture}>
        <View style={styles.canvasBounds}>
          <Animated.View style={[styles.canvasSurface, animatedCanvasStyle]}>
            {CANVAS_ITEMS.map((item, index) => (
                <TouchableOpacity
                                  key={index}
                                 
                                  activeOpacity={0.8}
                                onPress={handleSignUp} 
                                >
              <View
                key={item.id}
                style={[
                  styles.card,
                  {
                    left: item.x,
                    top: item.y,
                    width: item.width,
                    height: item.height,
                  },
                ]}
              >
                <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.category}</Text>
                </View>
                <View style={styles.cardOverlay}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                </View>
              </View>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  Safecontainer:{
    flex:1
  },
  flexContainer: {
    flex: 1,
    backgroundColor: '#0F0F11',
  },
  floatingHeader: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  headerSubtitle: {
    color: '#8E8E93',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  headerTitle: {
    color: '#F2F2F7',
    fontSize: 24,
    fontWeight: '300',
    letterSpacing: 0.5,
  },
  canvasBounds: {
    flex: 1,
    overflow: 'hidden',
  },
  canvasSurface: {
    width: 1200,
    height: 1200,
  },
  card: {
    position: 'absolute',
    backgroundColor: '#161618',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#26262A',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(15, 15, 17, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  badgeText: {
    color: '#F2F2F7',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  cardOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
    backgroundColor: 'rgba(15, 15, 17, 0.65)',
  },
  cardTitle: {
    color: '#F2F2F7',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default InspoCanvasScreen;