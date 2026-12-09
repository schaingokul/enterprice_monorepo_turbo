
import React from 'react';

import {
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';

import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
  Path,
  Rect,
  Circle,
  Line,
  G,
  Text as SvgText,
} from 'react-native-svg';

// ==================================================
// TYPES
// ==================================================

interface AttendanceCardProps {
  title?: string;
  time?: string;
  attendanceStatus?: string;
  checkoutStatus?: string;
  onCheckOut?: () => void;
}

// ==================================================
// COLORS
// ==================================================

const COLORS = {
  navy: '#102A56',
  dark: '#172B4D',
  primary: '#1769D2',
  secondary: '#438CE8',
  light: '#bddbf8',
  white: '#FFFFFF',

  // Exact Welcome Header Background
  backgroundStart: '#8bafed',
  backgroundMiddle: '#8bafed',
  backgroundEnd: '#8bafed',
};

// ==================================================
// SVG CONFIGURATION
// ==================================================

const SVG_WIDTH = 850;
const SVG_HEIGHT = 480;

const HORIZONTAL_MARGIN = 10;

// Original aspect ratio
const ASPECT_RATIO = SVG_HEIGHT / SVG_WIDTH;

// ==================================================
// OUTER SHAPE CONFIGURATION
// ==================================================

// Left shoulder
const LEFT_SHOULDER_START_X = 8;
const LEFT_SHOULDER_START_Y = 102;

const LEFT_CONTROL_1_X = 8;
const LEFT_CONTROL_1_Y = 55;

const LEFT_CONTROL_2_X = 40;
const LEFT_CONTROL_2_Y = 31;

// Connection between left shoulder and main top curve
const TOP_JOIN_X = 100;
const TOP_JOIN_Y = 40;

// Main top curve
const TOP_CURVE_CONTROL_1_X = 190;
const TOP_CURVE_CONTROL_1_Y = 52;

const TOP_CURVE_CONTROL_2_X = 280;
const TOP_CURVE_CONTROL_2_Y = 58;

const TOP_CURVE_END_X = 370;
const TOP_CURVE_END_Y = 53;

// Second top curve
const SECOND_CURVE_CONTROL_1_X = 500;
const SECOND_CURVE_CONTROL_1_Y = 49;

const SECOND_CURVE_CONTROL_2_X = 625;
const SECOND_CURVE_CONTROL_2_Y = 30;

const SECOND_CURVE_END_X = 735;
const SECOND_CURVE_END_Y = 15;

// Right shoulder
const RIGHT_CONTROL_1_X = 790;
const RIGHT_CONTROL_1_Y = 8;

const RIGHT_CONTROL_2_X = 830;
const RIGHT_CONTROL_2_Y = 40;

const RIGHT_SHOULDER_END_X = 835;
const RIGHT_SHOULDER_END_Y = 85;

// ==================================================
// INNER CARD CONFIGURATION
// ==================================================

const INNER_CARD_TOP = 56;
const INNER_CARD_CURVE = 125;

// ==================================================
// COMPONENT
// ==================================================

const AttendanceCard3: React.FC<AttendanceCardProps> = ({
  title = 'Todays,Overview',
  time = '09:41 AM',
  attendanceStatus = 'Checked In',
  checkoutStatus = 'Not Checked Out',
  onCheckOut,
}) => {
  const { width: deviceWidth } = useWindowDimensions();

  // ==================================================
  // RESPONSIVE DIMENSIONS
  // ==================================================

  const cardWidth = Math.max(
    0,
    deviceWidth - HORIZONTAL_MARGIN * 2,
  );

  const cardHeight = cardWidth * ASPECT_RATIO;

  // ==================================================
  // OUTER BACKGROUND PATH
  // ==================================================

  const TOP_OFFSET = 10;

  const outerBackgroundPath = `
    M 100 ${40 - TOP_OFFSET}

    C 190 ${52 - 5},
      280 ${58 - 5},
      370 ${53 - 5}

    C 500 ${49 - TOP_OFFSET},
      625 ${30 - TOP_OFFSET},
      735 ${15 - TOP_OFFSET}

    C 790 ${8 - TOP_OFFSET},
      830 ${40 - TOP_OFFSET},
      835 ${85 - TOP_OFFSET}

    L 845 350

    C 849 402, 820 427, 772 427

    L 85 427

    C 35 427, 8 398, 8 347

    L 8 ${92 - TOP_OFFSET}

    C 8 ${35 - TOP_OFFSET},
      40 ${31 - TOP_OFFSET},
      100 ${40 - TOP_OFFSET}

    Z
  `;

  // ==================================================
  // INNER GLASS CARD PATH
  // ==================================================

  const BOTTOM_RADIUS = 50;

  const innerCardPath = `
    M 0 ${INNER_CARD_CURVE}

    Q 0 ${INNER_CARD_TOP},
      30 ${INNER_CARD_TOP}

    L 820 ${INNER_CARD_TOP}

    Q 850 ${INNER_CARD_TOP},
      850 ${INNER_CARD_CURVE}

    L 850 ${430 - BOTTOM_RADIUS}

    Q 850 430,
      800 430

    L 50 430

    Q 0 430,
      0 ${430 - BOTTOM_RADIUS}

    Z
  `;

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <View
      style={[
        styles.outerOutline,
        {
          width: cardWidth,
          height: cardHeight,
        },
      ]}
    >

      {/* MAIN CONTAINER */}

      <View style={styles.container}>

        {/* ==========================================
            OUTER BACKGROUND SVG
        ========================================== */}

        <Svg
          style={StyleSheet.absoluteFill}
          width="100%"
          height="100%"
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          preserveAspectRatio="none"
        >

          <Defs>

            {/* SOFT BLUE BACKGROUND GRADIENT */}

            <LinearGradient
              id="attendanceGradient"
              x1="0"
              y1="0"
              x2="850"
              y2="430"
              gradientUnits="userSpaceOnUse"
            >

              <Stop
                offset="0%"
                stopColor={COLORS.backgroundStart}
              />

              <Stop
                offset="45%"
                stopColor={COLORS.backgroundMiddle}
              />

              <Stop
                offset="100%"
                stopColor={COLORS.backgroundEnd}
              />

            </LinearGradient>

            {/* SOFT CLOCK GLOW */}

            <RadialGradient
              id="clockGlow"
              cx="35%"
              cy="25%"
              rx="75%"
              ry="75%"
            >

              <Stop
                offset="0%"
                stopColor={COLORS.white}
                stopOpacity="0.75"
              />

              <Stop
                offset="65%"
                stopColor={COLORS.light}
                stopOpacity="0.35"
              />

              <Stop
                offset="100%"
                stopColor={COLORS.backgroundStart}
                stopOpacity="0.05"
              />

            </RadialGradient>

          </Defs>

          {/* MAIN BACKGROUND SHAPE */}

          <Path
            d={outerBackgroundPath}
            fill="url(#attendanceGradient)"
          />

          {/* ====================================
              DECORATIVE CLOCK
          ==================================== */}

          <G>

            <Circle
              cx="750"
              cy="140"
              r="112"
              fill="url(#clockGlow)"
            />

            {/* CLOCK MARKERS */}

            <G
              stroke={COLORS.secondary}
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.22"
            >

              <Line
                x1="750"
                y1="45"
                x2="750"
                y2="60"
              />

              <Line
                x1="750"
                y1="220"
                x2="750"
                y2="235"
              />

              <Line
                x1="655"
                y1="140"
                x2="670"
                y2="140"
              />

              <Line
                x1="830"
                y1="140"
                x2="845"
                y2="140"
              />

              <Line
                x1="683"
                y1="73"
                x2="695"
                y2="85"
              />

              <Line
                x1="805"
                y1="195"
                x2="817"
                y2="207"
              />

              <Line
                x1="805"
                y1="85"
                x2="817"
                y2="73"
              />

              <Line
                x1="683"
                y1="207"
                x2="695"
                y2="195"
              />

            </G>

            {/* CLOCK HANDS */}

            <G
              stroke={COLORS.primary}
              strokeWidth="9"
              strokeLinecap="round"
              opacity="0.35"
            >

              <Line
                x1="750"
                y1="140"
                x2="715"
                y2="95"
              />

              <Line
                x1="750"
                y1="140"
                x2="800"
                y2="108"
              />

            </G>

            <Circle
              cx="750"
              cy="140"
              r="7"
              fill={COLORS.primary}
              opacity="0.5"
            />

          </G>

        </Svg>

        {/* ==========================================
            INNER SEMI-TRANSPARENT CARD
        ========================================== */}

        <View style={styles.inSideSVGcontainer}>

          <Svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            preserveAspectRatio="none"
          >

            <Defs>

              {/* SOFT BLUE GLASS GRADIENT */}

              <LinearGradient
                id="innerCardGradient"
                x1="0"
                y1="0"
                x2="850"
                y2="430"
                gradientUnits="userSpaceOnUse"
              >

                <Stop
                  offset="0%"
                  stopColor={COLORS.white}
                  stopOpacity="0.65"
                />

                <Stop
                  offset="50%"
                  stopColor={COLORS.backgroundMiddle}
                  stopOpacity="0.45"
                />

                <Stop
                  offset="100%"
                  stopColor="#B8D9FF"
                  stopOpacity="0.30"
                />

              </LinearGradient>

            </Defs>

            {/* INNER CARD SHAPE */}

            <Path
              d={innerCardPath}
              fill="url(#innerCardGradient)"
              stroke={COLORS.white}
              strokeOpacity="0.55"
              strokeWidth="0.5"
            />

            
            {/* Title */}

            <SvgText
              x="40"
              y="124"
              fill={COLORS.dark}
              fontSize="33"
              fontWeight="900"
            >
              {title}
            </SvgText>

            {/* ====================================
                CURRENT TIME
            ==================================== */}

            <SvgText
              x="55"
              y="255"
              fill={COLORS.navy}
              fontSize="66"
              fontWeight="800"
              letterSpacing="1"
            >
              {time}
            </SvgText>

            {/* ====================================
                CHECK-IN STATUS
            ==================================== */}

            <SvgText
              x="55"
              y="340"
              fill={COLORS.dark}
              fontSize="25"
              fontWeight="600"
            >
              You are currently
            </SvgText>

            {/* CHECKED-IN BADGE */}

            <Rect
              x="290"
              y="308"
              width="190"
              height="55"
              rx="28"
              fill="#B9F4D7"
            />

            <Circle
              cx="320"
              cy="335"
              r="13"
              fill="#079B69"
            />

            <Path
              d="M313 335 L318 340 L328 329"
              stroke={COLORS.white}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            <SvgText
              x="342"
              y="343"
              fill="#075D4B"
              fontSize="19"
              fontWeight="700"
            >
              {attendanceStatus}
            </SvgText>

            {/* ====================================
                VERTICAL DIVIDER
            ==================================== */}

            <Line
              x1="510"
              y1="180"
              x2="510"
              y2="350"
              stroke={COLORS.secondary}
              strokeWidth="2"
              opacity="0.35"
            />

            {/* ====================================
                CHECKOUT CLOCK
            ==================================== */}

            <Circle
              cx="565"
              cy="240"
              r="21"
              stroke={COLORS.primary}
              strokeWidth="4"
              fill="none"
            />

            <Path
              d="M565 225 V240 L576 247"
              stroke={COLORS.primary}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            {/* CHECKOUT STATUS */}

            <SvgText
              x="605"
              y="248"
              fill={COLORS.dark}
              fontSize="20"
              fontWeight="500"
            >
              {checkoutStatus}
            </SvgText>

            {/* ====================================
                CHECKOUT BUTTON
            ==================================== */}

            <Rect
              x="575"
              y="295"
              width="210"
              height="58"
              rx="30"
              fill={COLORS.primary}
              fillOpacity="0.10"
              stroke={COLORS.primary}
              strokeOpacity="0.75"
              strokeWidth="2"
              onPress={onCheckOut}
            />

            <SvgText
              x="610"
              y="332"
              fill={COLORS.navy}
              fontSize="20"
              fontWeight="600"
              pointerEvents="none"
            >
              Check Out
            </SvgText>

            <Path
              d="M746 324 H765 M757 316 L765 324 L757 332"
              stroke={COLORS.navy}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              pointerEvents="none"
            />

          </Svg>

        </View>

      </View>

    </View>
  );
};

export default AttendanceCard3;

// ==================================================
// STYLES
// ==================================================

const styles = StyleSheet.create({

  // OUTER BORDER AND SOFT BLUE SHADOW

  outerOutline: {
    alignSelf: 'center',
    position: 'relative',

    borderRadius: 0,

    borderColor: 'rgba(255,255,255,0.30)',

    shadowColor: '#438CE8',

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.20,

    elevation: 0,
  },

  // MAIN CONTAINER

  container: {
    flex: 1,
    position: 'relative',

    borderRadius: 0,
    overflow: 'hidden',
  },

  // INNER SVG LAYER

  inSideSVGcontainer: {
    position: 'absolute',

    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },

});
