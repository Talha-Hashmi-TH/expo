import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Course = {
  code: string;
  name: string;
  color: string;
  credits: number;
};

type StudyBlock = {
  day: string;
  time: string;
  course: string;
  focus: string;
};

const courses: Course[] = [
  { code: 'BIO 210', name: 'Cell Biology', color: '#0EA5E9', credits: 4 },
  { code: 'MATH 241', name: 'Statistics', color: '#8B5CF6', credits: 3 },
  { code: 'HIST 118', name: 'Modern History', color: '#F97316', credits: 3 },
  { code: 'CS 101', name: 'Programming Lab', color: '#10B981', credits: 4 },
];

const weeklyTemplate: StudyBlock[] = [
  { day: 'Mon', time: '9:00 AM', course: 'BIO 210', focus: 'Lecture notes + flashcards' },
  { day: 'Tue', time: '11:30 AM', course: 'MATH 241', focus: 'Problem set practice' },
  { day: 'Wed', time: '2:00 PM', course: 'CS 101', focus: 'Lab build session' },
  { day: 'Thu', time: '10:00 AM', course: 'HIST 118', focus: 'Reading summary' },
  { day: 'Fri', time: '3:30 PM', course: 'MATH 241', focus: 'Quiz prep sprint' },
];

const quickStats = [
  { label: 'Study hours', value: '18.5', helper: 'planned this week' },
  { label: 'Assignments', value: '7', helper: 'open tasks' },
  { label: 'Next exam', value: '12d', helper: 'statistics midterm' },
];

function generatePlan(intensity: 'balanced' | 'exam') {
  return weeklyTemplate.map((block, index) => ({
    ...block,
    duration: intensity === 'exam' && index % 2 === 0 ? '90 min' : '60 min',
    room: index % 2 === 0 ? 'Library floor 2' : 'Study lounge',
  }));
}

export default function HomeScreen() {
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const [intensity, setIntensity] = useState<'balanced' | 'exam'>('balanced');
  const generatedPlan = useMemo(() => generatePlan(intensity), [intensity]);

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.contentContainer,
        { paddingTop: safeAreaInsets.top + Spacing.four, paddingBottom: BottomTabInset + Spacing.four },
      ]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.heroCard}>
          <View style={styles.badge}>
            <ThemedText type="smallBold" style={styles.badgeText}>
              College Ready
            </ThemedText>
          </View>
          <ThemedText type="title" style={styles.title}>
            Student Study Planner
          </ThemedText>
          <ThemedText style={styles.heroCopy} themeColor="textSecondary">
            Generate a balanced weekly timetable, protect focus blocks, and see what needs your
            attention before deadlines pile up.
          </ThemedText>
        </ThemedView>

        <View style={styles.statsGrid}>
          {quickStats.map((stat) => (
            <ThemedView type="backgroundElement" style={styles.statCard} key={stat.label}>
              <ThemedText type="subtitle" style={styles.statValue}>
                {stat.value}
              </ThemedText>
              <ThemedText type="smallBold">{stat.label}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {stat.helper}
              </ThemedText>
            </ThemedView>
          ))}
        </View>

        <ThemedView type="backgroundElement" style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Timetable generator
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                Pick a study mode and get an auto-filled week.
              </ThemedText>
            </View>
            <View style={styles.segmentedControl}>
              {(['balanced', 'exam'] as const).map((mode) => {
                const isSelected = intensity === mode;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    key={mode}
                    onPress={() => setIntensity(mode)}
                    style={[
                      styles.segmentButton,
                      { backgroundColor: isSelected ? '#2563EB' : 'transparent' },
                    ]}>
                    <ThemedText
                      type="smallBold"
                      style={{ color: isSelected ? '#FFFFFF' : theme.text }}>
                      {mode === 'balanced' ? 'Balanced' : 'Exam'}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.timeline}>
            {generatedPlan.map((block) => {
              const course = courses.find((item) => item.code === block.course);
              return (
                <View style={styles.timelineRow} key={`${block.day}-${block.course}`}>
                  <View style={styles.timeColumn}>
                    <ThemedText type="smallBold">{block.day}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {block.time}
                    </ThemedText>
                  </View>
                  <ThemedView style={[styles.planCard, { borderLeftColor: course?.color ?? '#2563EB' }]}>
                    <ThemedText type="smallBold">{block.course}</ThemedText>
                    <ThemedText>{block.focus}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {block.duration} • {block.room}
                    </ThemedText>
                  </ThemedView>
                </View>
              );
            })}
          </View>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.sectionCard}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Course load
          </ThemedText>
          <View style={styles.courseGrid}>
            {courses.map((course) => (
              <ThemedView style={styles.courseCard} key={course.code}>
                <View style={[styles.courseDot, { backgroundColor: course.color }]} />
                <ThemedText type="smallBold">{course.code}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {course.name}
                </ThemedText>
                <ThemedText type="code">{course.credits} credits</ThemedText>
              </ThemedView>
            ))}
          </View>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
  },
  heroCard: {
    borderRadius: 32,
    padding: Spacing.four,
    gap: Spacing.three,
    backgroundColor: '#DBEAFE',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1D4ED8',
    borderRadius: 999,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
  },
  badgeText: {
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    color: '#0F172A',
    fontSize: 42,
    lineHeight: 46,
  },
  heroCopy: {
    color: '#334155',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  statCard: {
    flex: 1,
    borderRadius: 24,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  statValue: {
    fontSize: 28,
    lineHeight: 34,
  },
  sectionCard: {
    borderRadius: 28,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  sectionHeader: {
    gap: Spacing.three,
  },
  sectionTitle: {
    fontSize: 26,
    lineHeight: 34,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: 'rgba(148, 163, 184, 0.22)',
    borderRadius: 999,
    padding: Spacing.one,
  },
  segmentButton: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 999,
    paddingVertical: Spacing.two,
  },
  timeline: {
    gap: Spacing.two,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  timeColumn: {
    width: 82,
    paddingTop: Spacing.two,
  },
  planCard: {
    flex: 1,
    borderLeftWidth: 5,
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.half,
  },
  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  courseCard: {
    width: '48%',
    borderRadius: 20,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  courseDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
