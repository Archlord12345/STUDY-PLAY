
import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Platform } from "react-native";
import { Stack, useRouter } from "expo-router";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown } from "react-native-reanimated";

interface PracticeActivity {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
}

export default function PracticeScreen() {
  const router = useRouter();

  const activities: PracticeActivity[] = [
    {
      id: '1',
      title: 'Daily Review',
      description: 'Review what you learned yesterday',
      icon: 'star.fill',
      color: '#4C8BF5',
      difficulty: 'Easy',
      points: 10,
    },
    {
      id: '2',
      title: 'Speed Challenge',
      description: 'Answer as many questions as you can in 60 seconds',
      icon: 'bolt.fill',
      color: '#FFEB3B',
      difficulty: 'Hard',
      points: 50,
    },
    {
      id: '3',
      title: 'Vocabulary Builder',
      description: 'Learn 10 new words today',
      icon: 'text.book.closed.fill',
      color: '#7454F2',
      difficulty: 'Medium',
      points: 20,
    },
    {
      id: '4',
      title: 'Grammar Practice',
      description: 'Master grammar rules with exercises',
      icon: 'pencil.circle.fill',
      color: '#FF9500',
      difficulty: 'Medium',
      points: 25,
    },
    {
      id: '5',
      title: 'Math Drills',
      description: 'Practice arithmetic and problem solving',
      icon: 'function',
      color: '#34C759',
      difficulty: 'Easy',
      points: 15,
    },
    {
      id: '6',
      title: 'Memory Game',
      description: 'Test your memory with flashcards',
      icon: 'brain.head.profile',
      color: '#FF2D55',
      difficulty: 'Medium',
      points: 30,
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return colors.success;
      case 'Medium':
        return colors.warning;
      case 'Hard':
        return colors.accent;
      default:
        return colors.textSecondary;
    }
  };

  const renderActivity = (activity: PracticeActivity, index: number) => (
    <Animated.View
      key={activity.id}
      entering={FadeInDown.delay(index * 100).springify()}
    >
      <Pressable
        style={styles.activityCard}
        onPress={() => router.push(`/quiz?type=${activity.title}`)}
      >
        <View style={[styles.activityIcon, { backgroundColor: activity.color }]}>
          <IconSymbol name={activity.icon as any} color="#FFFFFF" size={28} />
        </View>
        <View style={styles.activityContent}>
          <Text style={styles.activityTitle}>{activity.title}</Text>
          <Text style={styles.activityDescription}>{activity.description}</Text>
          <View style={styles.activityMetadata}>
            <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(activity.difficulty) + '20' }]}>
              <Text style={[styles.difficultyText, { color: getDifficultyColor(activity.difficulty) }]}>
                {activity.difficulty}
              </Text>
            </View>
            <View style={styles.pointsBadge}>
              <IconSymbol name="star.fill" color={colors.highlight} size={12} />
              <Text style={styles.pointsText}>{activity.points} XP</Text>
            </View>
          </View>
        </View>
        <IconSymbol name="chevron.right" color={colors.textSecondary} size={20} />
      </Pressable>
    </Animated.View>
  );

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: "Practice",
            headerLargeTitle: true,
            headerTransparent: false,
            headerBlurEffect: "regular",
          }}
        />
      )}
      <View style={styles.container}>
        <LinearGradient
          colors={['#4C8BF5', '#7454F2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <Text style={styles.streakText}>🔥 5 Day Streak!</Text>
            <Text style={styles.motivationText}>Keep practicing to maintain your streak</Text>
          </View>
        </LinearGradient>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            Platform.OS !== 'ios' && styles.scrollContentWithTabBar
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Practice Activities</Text>
            <View style={styles.activitiesContainer}>
              {activities.map((activity, index) => renderActivity(activity, index))}
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 0 : 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  streakText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  motivationText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  scrollContentWithTabBar: {
    paddingBottom: 100,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 16,
  },
  activitiesContainer: {
    gap: 12,
  },
  activityCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
    elevation: 3,
  },
  activityIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  activityMetadata: {
    flexDirection: 'row',
    gap: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: colors.highlight + '20',
    borderRadius: 6,
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
});
