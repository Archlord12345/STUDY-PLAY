
import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Platform } from "react-native";
import { Stack, useRouter } from "expo-router";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";
import Animated, { FadeInDown } from "react-native-reanimated";

interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: number;
  duration: string;
}

export default function CoursesScreen() {
  const router = useRouter();

  const courses: Course[] = [
    {
      id: '1',
      title: 'Mathematics',
      description: 'Master algebra, geometry, and calculus',
      icon: 'number',
      color: '#4C8BF5',
      lessons: 24,
      duration: '8 weeks',
    },
    {
      id: '2',
      title: 'History',
      description: 'Explore world history and civilizations',
      icon: 'book.fill',
      color: '#7454F2',
      lessons: 18,
      duration: '6 weeks',
    },
    {
      id: '3',
      title: 'English',
      description: 'Improve grammar, writing, and literature',
      icon: 'text.bubble.fill',
      color: '#FF9500',
      lessons: 20,
      duration: '7 weeks',
    },
    {
      id: '4',
      title: 'Science',
      description: 'Learn physics, chemistry, and biology',
      icon: 'flask.fill',
      color: '#34C759',
      lessons: 30,
      duration: '10 weeks',
    },
    {
      id: '5',
      title: 'Geography',
      description: 'Discover countries, cultures, and landscapes',
      icon: 'globe',
      color: '#00C7BE',
      lessons: 15,
      duration: '5 weeks',
    },
    {
      id: '6',
      title: 'Computer Science',
      description: 'Learn programming and algorithms',
      icon: 'laptopcomputer',
      color: '#5856D6',
      lessons: 28,
      duration: '9 weeks',
    },
  ];

  const renderCourse = (course: Course, index: number) => (
    <Animated.View
      key={course.id}
      entering={FadeInDown.delay(index * 100).springify()}
    >
      <Pressable
        style={styles.courseCard}
        onPress={() => router.push(`/course?id=${course.id}&title=${course.title}`)}
      >
        <View style={[styles.courseIcon, { backgroundColor: course.color }]}>
          <IconSymbol name={course.icon as any} color="#FFFFFF" size={32} />
        </View>
        <View style={styles.courseContent}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseDescription}>{course.description}</Text>
          <View style={styles.courseMetadata}>
            <View style={styles.metadataItem}>
              <IconSymbol name="book.fill" color={colors.textSecondary} size={14} />
              <Text style={styles.metadataText}>{course.lessons} lessons</Text>
            </View>
            <View style={styles.metadataItem}>
              <IconSymbol name="clock.fill" color={colors.textSecondary} size={14} />
              <Text style={styles.metadataText}>{course.duration}</Text>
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
            title: "All Courses",
            headerLargeTitle: true,
            headerTransparent: false,
            headerBlurEffect: "regular",
          }}
        />
      )}
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            Platform.OS !== 'ios' && styles.scrollContentWithTabBar
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Explore Courses</Text>
            <Text style={styles.headerSubtitle}>
              Choose a course to start your learning journey
            </Text>
          </View>
          <View style={styles.coursesContainer}>
            {courses.map((course, index) => renderCourse(course, index))}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  scrollContentWithTabBar: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 0 : 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  coursesContainer: {
    paddingHorizontal: 20,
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
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  courseContent: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  courseDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  courseMetadata: {
    flexDirection: 'row',
    gap: 16,
  },
  metadataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metadataText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
