import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

interface DummyComment {
  id: string;
  user: string;
  time: string;
  text: string;
}

const DUMMY_COMMENTS: DummyComment[] = [
  {
    id: '1',
    user: 'Student',
    time: '2m ago',
    text: 'Smooth layout, but maybe make the submit button larger. The color scheme is very refreshing and clean. Love the minimalist facial expression design!',
  },
//   {
//     id: '2',
//     user: 'Sarah',
//     time: '1h ago',
//     text: 'The color scheme is super crisp on modern displays. The typography hierarchy feels spot on.',
//   },
];

const FeedbackScreen: React.FC = () => {
  const [comment, setComment] = useState<string>('');
  const [commentsList, setCommentsList] = useState<DummyComment[]>(DUMMY_COMMENTS);

  const handleAddComment = () => {
    if (!comment.trim()) return;

    const newEntry: DummyComment = {
      id: Date.now().toString(),
      user: 'You',
      time: 'Just now',
      text: comment.trim(),
    };

    setCommentsList([newEntry, ...commentsList]);
    setComment('');
  };

  const renderCommentItem = ({ item }: { item: DummyComment }) => (
    <View style={styles.commentCard}>
      {/* User Header Row */}
      <View style={styles.commentHeaderRow}>
        <Text style={styles.commentUser}>{item.user}</Text>
        <Text style={styles.commentTime}>{item.time}</Text>
      </View>

      {/* Structured Multi-line Text */}
      <Text style={styles.commentText} selectable>
        {item.text}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#B2F0C0', '#E8F8A8', '#B2F0C0', '#4FCB8D']}
        locations={[0, 0.35, 0.65, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientContainer}
      >
        <StatusBar barStyle="dark-content" backgroundColor="#B2F0C0" />

        <View style={styles.header} />

        <FlatList
          data={commentsList}
          keyExtractor={(item) => item.id}
          renderItem={renderCommentItem}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.mainContent}>
              <Text style={styles.titleText}>
                We’d love to hear your thoughts! Share your feedback on the design, overall feel, and anything you think we could improve
              </Text>

              {/* Face Illustration */}
              <View style={styles.faceContainer}>
                <View style={styles.eyebrowsRow}>
                  <View style={styles.eyebrow} />
                  <View style={styles.eyebrow} />
                </View>

                <View style={styles.eyesRow}>
                  <View style={styles.eye} />
                  <View style={styles.eye} />
                </View>

                <View style={styles.mouth} />
              </View>

              <Text style={styles.ratingText}>GOOD</Text>

              <View style={styles.sliderContainer} />

              {/* Comment Input Box */}
              {/* <View style={styles.commentContainer}>
                <TextInput
                  style={styles.textInput}
                  placeholder="Comment..."
                  placeholderTextColor="#829E88"
                  multiline
                  value={comment}
                  onChangeText={setComment}
                />
                <TouchableOpacity
                  style={styles.submitButton}
                  activeOpacity={0.8}
                  onPress={handleAddComment}
                >
                  <Text style={styles.submitButtonText}>Submit  →</Text>
                </TouchableOpacity>
              </View> */}

              <Text style={styles.sectionHeader}>Recent Feedbacks</Text>
            </View>
          }
          ListFooterComponent={
            <View style={styles.footer}>
              <Text style={styles.logoText}>CLARITY ARTS</Text>
            </View>
          }
        />
      </LinearGradient>
    </SafeAreaView>
  );
};

export default FeedbackScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B2F0C0',
  },
  gradientContainer: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingBottom: 24,
  },
  mainContent: {
    alignItems: 'center',
    paddingTop: 16,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    color: '#111111',
    lineHeight: 22,
    paddingHorizontal: 12,
  },
  faceContainer: {
    marginTop: 36,
    alignItems: 'center',
    width: 180,
  },
  eyebrowsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
  },
  eyebrow: {
    width: 76,
    height: 10,
    backgroundColor: '#000000',
    borderRadius: 5,
  },
  eyesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
    marginBottom: 12,
  },
  eye: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#000000',
  },
  mouth: {
    width: 48,
    height: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    borderWidth: 4,
    borderColor: '#000000',
    backgroundColor: 'transparent',
  },
  ratingText: {
    fontSize: 32,
    fontWeight: '900',
    color: '#000000',
    letterSpacing: 1.5,
    marginTop: 28,
  },
  sliderContainer: {
    width: width - 96,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  commentContainer: {
    width: '100%',
    height: 130,
    borderWidth: 1.5,
    borderColor: '#2D8259',
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    padding: 14,
    marginTop: 10,
    justifyContent: 'space-between',
  },
  textInput: {
    fontSize: 14,
    color: '#111111',
    textAlignVertical: 'top',
    paddingTop: 0,
  },
  submitButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#006B40',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  sectionHeader: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '800',
    color: '#006B40',
    marginTop: 24,
    marginBottom: 12,
  },
  /* Enhanced Comment Card Layout */
  commentCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(45, 130, 89, 0.25)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  commentHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  commentUser: {
    fontSize: 13,
    fontWeight: '800',
    color: '#005834',
  },
  commentTime: {
    fontSize: 11,
    color: '#5C7A67',
    fontWeight: '500',
  },
  commentText: {
    fontSize: 14,
    color: '#1A2E22',
    lineHeight: 20,
    letterSpacing: 0.2,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '900',
    color: '#006B40',
    letterSpacing: 2,
  },
});