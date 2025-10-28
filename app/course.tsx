
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Platform } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown } from "react-native-reanimated";

interface Lesson {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  locked: boolean;
  type: 'lesson' | 'quiz' | 'review';
}

export default function CourseScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const courseTitle = params.title as string || 'Course';
  const courseId = params.id as string;

  const [lessons] = useState<Lesson[]>([
    { id: '1', title: 'Introduction', description: 'Learn the basics', completed: true, locked: false, type: 'lesson' },
    { id: '2', title: 'Chapter 1 Quiz', description: 'Test your knowledge', completed: true, locked: false, type: 'quiz' },
    { id: '3', title: 'Advanced Concepts', description: 'Deep dive into topics', completed: false, locked: false, type: 'lesson' },
    { id: '4', title: 'Practice Session', description: 'Apply what you learned', completed: false, locked: false, type: 'review' },
    { id: '5', title: 'Final Assessment', description: 'Complete the course', completed: false, locked: true, type: 'quiz' },
  ]);

  const getIconForType = (type: string) => {
    switch (type) {
      case 'quiz':
        return 'checkmark.circle.fill';
      case 'review':
        return 'arrow.clockwise.circle.fill';
      default:
        return 'book.fill';
    }
  };

  const getColorForType = (type: string) => {
    switch (type) {
      case 'quiz':
        return colors.accent;
      case 'review':
        return colors.warning;
      default:
        return colors.primary;
    }
  };

  const renderLesson = (lesson: Lesson, index: number) => (
    <Animated.View
      key={lesson.id}
      entering={FadeInDown.delay(index * 100).springify()}
    >
      <Pressable
        style={[
          styles.lessonCard,
          lesson.locked && styles.lessonCardLocked
        ]}
        onPress={() => {
          if (!lesson.locked) {
            router.push(`/quiz?type=${lesson.title}&courseId=${courseId}`);
          }
        }}
        disabled={lesson.locked}
      >
        <View style={[
          styles.lessonIcon,
          { backgroundColor: lesson.locked ? colors.border : getColorForType(lesson.type) }
        ]}>
          <IconSymbol
            name={lesson.locked ? 'lock.fill' : getIconForType(lesson.type) as any}
            color="#FFFFFF"
            size={24}
          />
        </View>
        <View style={styles.lessonInfo}>
          <Text style={[
            styles.lessonTitle,
            lesson.locked && styles.lessonTitleLocked
          ]}>{lesson.title}</Text>
          <Text style={styles.lessonDescription}>{lesson.description}</Text>
        </View>
        {lesson.completed && (
          <View style={styles.completedBadge}>
            <IconSymbol name="checkmark" color={colors.success} size={20} />
          </View>
        )}
      </Pressable>
    </Animated.View>
  );

  return (
    <>
      <Stack.Screen
        options={{
          title: courseTitle,
          headerBackTitle: "Back",
          headerTintColor: Platform.OS === 'ios' ? colors.primary : '#FFFFFF',
          headerStyle: Platform.OS === 'ios' ? undefined : {
            backgroundColor: colors.primary,
          },
        }}
      />
      <View style={styles.container}>
        <LinearGradient
          colors={['#4C8BF5', '#7454F2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>{courseTitle}</Text>
            <Text style={styles.headerSubtitle}>Complete all lessons to master this course</Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>5</Text>
                <Text style={styles.statLabel}>Lessons</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>2/5</Text>
                <Text style={styles.statLabel}>Completed</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>40%</Text>
                <Text style={styles.statLabel}>Progress</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.lessonsContainer}>
            {lessons.map((lesson, index) => renderLesson(lesson, index))}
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
    paddingTop: Platform.OS === 'ios' ? 20 : 80,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 30,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  lessonsContainer: {
    gap: 12,
  },
  lessonCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
    elevation: 3,
  },
  lessonCardLocked: {
    opacity: 0.6,
  },
  lessonIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  lessonTitleLocked: {
    color: colors.textSecondary,
  },
  lessonDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  completedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
