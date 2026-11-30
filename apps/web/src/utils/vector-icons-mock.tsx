
// Safe web fallback mock for React Native Vector Icons
const IconMock = (props: { name?: string; size?: number; color?: string; style?: any }) => {
  return <span style={{ display: 'inline-block', width: props.size || 24, height: props.size || 24, ...props.style }} />;
};

export default IconMock;
export const Feather = IconMock;
export const FontAwesome = IconMock;
export const Ionicons = IconMock;
export const MaterialIcons = IconMock;
export const MaterialCommunityIcons = IconMock;
export const AntDesign = IconMock;
export const Entypo = IconMock;
export const EvilIcons = IconMock;
export const Foundation = IconMock;
export const Octicons = IconMock;
export const SimpleLineIcons = IconMock;
export const Zocial = IconMock;