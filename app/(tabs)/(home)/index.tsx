
import React from "react";
import { Stack } from "expo-router";
import { ScrollView, Pressable, StyleSheet, View, Text, Platform } from "react-native";
import { IconSymbol } from "@/components/IconSymbol";
import { useRouter } from "expo-router";
import { colors } from "@/styles/commonStyles";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown } from "react-native-reanimated";

interface Course {
  id: string;
  title: string;
  icon: string;
  level: number;
  progress: number;
  color: string;
}

interface PracticeItem {
  id: string;
  title: string;
  icon: string;
  color: string;
}

export default function HomeScreen() {
  const router = useRouter();

  const courses: Course[] = [
    { id: '1', title: 'Math', icon: 'number', level: 3, progress: 75, color: '#4C8BF5' },
    { id: '2', title: 'History', icon: 'book.fill', level: 2, progress: 30, color: '#7454F2' },
    { id: '3', title: 'English', icon: 'text.bubble.fill', level: 4, progress: 10, color: '#FF9500' },
    { id: '4', title: 'Science', icon: 'flask.fill', level: 1, progress: 5, color: '#34C759' },
  ];

  const practiceItems: PracticeItem[] = [
    { id: '1', title: 'Daily Review', icon: 'star.fill', color: '#4C8BF5' },
    { id: '2', title: 'New Words', icon: 'sparkles', color: '#7454F2' },
    { id: '3', title: 'Music Theory', icon: 'music.note', color: '#FF9500' },
    { id: '4', title: 'Grammar Challenge', icon: 'puzzlepiece.fill', color: '#F44336' },
  ];

  const renderCourseCard = (course: Course, index: number) => (
    <Animated.View
      key={course.id}
      entering={FadeInDown.delay(index * 100).springify()}
    >
      <Pressable
        style={styles.courseCard}
        onPress={() => router.push(`/course?id=${course.id}&title=${course.title}`)}
      >
        <View style={[styles.courseIcon, { backgroundColor: course.color }]}>
          <IconSymbol name={course.icon as any} color="#FFFFFF" size={28} />
        </View>
        <View style={styles.courseInfo}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseLevel}>Level {course.level}</Text>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${course.progress}%`, backgroundColor: course.color }
                ]}
              />
            </View>
            <Text style={styles.progressText}>{course.progress}%</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );

  const renderPracticeItem = (item: PracticeItem, index: number) => (
    <Animated.View
      key={item.id}
      entering={FadeInDown.delay(400 + index * 100).springify()}
    >
      <Pressable
        style={[
          styles.practiceItem,
          index === 1 && styles.practiceItemHighlight
        ]}
        onPress={() => router.push(`/quiz?type=${item.title}`)}
      >
        <View style={[styles.practiceIcon, { backgroundColor: item.color }]}>
          <IconSymbol name={item.icon as any} color="#FFFFFF" size={20} />
        </View>
        <Text style={[
          styles.practiceText,
          index === 1 && styles.practiceTextHighlight
        ]}>{item.title}</Text>
      </Pressable>
    </Animated.View>
  );

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: "Study Play",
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
            <Text style={styles.xpText}>45/100 XP</Text>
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
            <Text style={styles.sectionTitle}>Ready to learn?</Text>
            <View style={styles.coursesGrid}>
              {courses.map((course, index) => renderCourseCard(course, index))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today&apos;s Practice</Text>
            <View style={styles.practiceGrid}>
              {practiceItems.map((item, index) => renderPracticeItem(item, index))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Progress</Text>
            <View style={styles.progressCard}>
              <View style={styles.progressItem}>
                <IconSymbol name="star.fill" color={colors.highlight} size={24} />
                <Text style={styles.progressLabel}>Total XP</Text>
                <Text style={styles.progressValue}>1,200</Text>
              </View>
              <View style={styles.progressDivider} />
              <View style={styles.progressItem}>
                <IconSymbol name="graduationcap.fill" color={colors.primary} size={24} />
                <Text style={styles.progressLabel}>Courses</Text>
                <Text style={styles.progressValue}>8</Text>
              </View>
              <View style={styles.progressDivider} />
              <View style={styles.progressItem}>
                <IconSymbol name="flame.fill" color={colors.accent} size={24} />
                <Text style={styles.progressLabel}>Streak</Text>
                <Text style={styles.progressValue}>5 days</Text>
              </View>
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
    alignItems: 'flex-end',
  },
  xpText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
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
  coursesGrid: {
    gap: 12,
  },
  courseCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
    elevation: 3,
  },
  courseIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  courseLevel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    width: 40,
  },
  practiceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  practiceItem: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minWidth: '48%',
    flex: 1,
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
    elevation: 3,
  },
  practiceItemHighlight: {
    backgroundColor: colors.secondary,
  },
  practiceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  practiceText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  practiceTextHighlight: {
    color: '#FFFFFF',
  },
  progressCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
    elevation: 3,
  },
  progressItem: {
    alignItems: 'center',
    gap: 8,
  },
  progressLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  progressValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  progressDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
});
