import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Assignment = {
  id: number;
  course: string;
  title: string;
  due: string;
  priority: 'High' | 'Medium' | 'Low';
};

type Exam = {
  course: string;
  title: string;
  date: string;
  color: string;
};

const assignments: Assignment[] = [
  { id: 1, course: 'CS 101', title: 'Build calculator app', due: 'Jun 13, 2026', priority: 'High' },
  { id: 2, course: 'BIO 210', title: 'Cell cycle lab report', due: 'Jun 15, 2026', priority: 'High' },
  { id: 3, course: 'HIST 118', title: 'Primary source notes', due: 'Jun 18, 2026', priority: 'Medium' },
  { id: 4, course: 'MATH 241', title: 'Regression worksheet', due: 'Jun 20, 2026', priority: 'Medium' },
];

const exams: Exam[] = [
  { course: 'MATH 241', title: 'Statistics Midterm', date: '2026-06-21', color: '#8B5CF6' },
  { course: 'BIO 210', title: 'Cell Biology Practical', date: '2026-06-28', color: '#0EA5E9' },
  { course: 'CS 101', title: 'Programming Final', date: '2026-07-07', color: '#10B981' },
];

function daysUntil(date: string) {
  const today = new Date();
  const target = new Date(`${date}T09:00:00`);
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / millisecondsPerDay));
}

export default function TrackerScreen() {
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const [completedAssignments, setCompletedAssignments] = useState<number[]>([3]);
  const completedCount = completedAssignments.length;
  const completionPercent = useMemo(
    () => Math.round((completedCount / assignments.length) * 100),
    [completedCount],
  );

  function toggleAssignment(id: number) {
    setCompletedAssignments((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.contentContainer,
        { paddingTop: safeAreaInsets.top + Spacing.four, paddingBottom: BottomTabInset + Spacing.four },
      ]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.headerCard}>
          <ThemedText type="title" style={styles.title}>
            Assignment Tracker
          </ThemedText>
          <ThemedText style={styles.headerCopy} themeColor="textSecondary">
            Keep coursework moving with tappable tasks, priority labels, and a countdown for every
            upcoming exam.
          </ThemedText>
          <View style={styles.progressShell}>
            <View style={[styles.progressFill, { width: `${completionPercent}%` }]} />
          </View>
          <ThemedText type="smallBold" style={styles.progressText}>
            {completionPercent}% complete • {assignments.length - completedCount} assignments left
          </ThemedText>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.sectionCard}>
          <View style={styles.sectionHeadingRow}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Due soon
            </ThemedText>
            <ThemedText type="code">tap to finish</ThemedText>
          </View>

          <View style={styles.assignmentList}>
            {assignments.map((assignment) => {
              const isDone = completedAssignments.includes(assignment.id);
              return (
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isDone }}
                  key={assignment.id}
                  onPress={() => toggleAssignment(assignment.id)}
                  style={({ pressed }) => [styles.assignmentPressable, pressed && styles.pressed]}>
                  <ThemedView style={styles.assignmentCard}>
                    <View
                      style={[
                        styles.checkbox,
                        { backgroundColor: isDone ? '#16A34A' : 'transparent' },
                      ]}>
                      {isDone && (
                        <ThemedText type="smallBold" style={styles.checkmark}>
                          ✓
                        </ThemedText>
                      )}
                    </View>
                    <View style={styles.assignmentDetails}>
                      <ThemedText type="smallBold" style={isDone && styles.completedText}>
                        {assignment.title}
                      </ThemedText>
                      <ThemedText type="small" themeColor="textSecondary">
                        {assignment.course} • due {assignment.due}
                      </ThemedText>
                    </View>
                    <View
                      style={[
                        styles.priorityPill,
                        assignment.priority === 'High' ? styles.highPriority : styles.mediumPriority,
                      ]}>
                      <ThemedText type="code" style={styles.priorityText}>
                        {assignment.priority}
                      </ThemedText>
                    </View>
                  </ThemedView>
                </Pressable>
              );
            })}
          </View>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.sectionCard}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Exam countdown
          </ThemedText>
          <View style={styles.examList}>
            {exams.map((exam) => (
              <ThemedView style={styles.examCard} key={exam.title}>
                <View style={[styles.examAccent, { backgroundColor: exam.color }]} />
                <View style={styles.examContent}>
                  <ThemedText type="smallBold">{exam.title}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {exam.course} • {new Date(`${exam.date}T09:00:00`).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </ThemedText>
                </View>
                <View style={styles.countdownBadge}>
                  <ThemedText type="subtitle" style={styles.countdownNumber}>
                    {daysUntil(exam.date)}
                  </ThemedText>
                  <ThemedText type="code">days</ThemedText>
                </View>
              </ThemedView>
            ))}
          </View>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.tipCard}>
          <ThemedText type="smallBold">Planner tip</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Schedule assignment drafts at least two study blocks before the due date, then reserve
            the final block for editing and submission.
          </ThemedText>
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
  headerCard: {
    borderRadius: 32,
    padding: Spacing.four,
    gap: Spacing.three,
    backgroundColor: '#DCFCE7',
  },
  title: {
    color: '#052E16',
    fontSize: 40,
    lineHeight: 44,
  },
  headerCopy: {
    color: '#166534',
  },
  progressShell: {
    height: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(22, 101, 52, 0.18)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#16A34A',
  },
  progressText: {
    color: '#14532D',
  },
  sectionCard: {
    borderRadius: 28,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 26,
    lineHeight: 34,
  },
  assignmentList: {
    gap: Spacing.two,
  },
  assignmentPressable: {
    borderRadius: 20,
  },
  pressed: {
    opacity: 0.76,
  },
  assignmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    lineHeight: 18,
  },
  assignmentDetails: {
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.58,
  },
  priorityPill: {
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  highPriority: {
    backgroundColor: '#FEE2E2',
  },
  mediumPriority: {
    backgroundColor: '#FEF3C7',
  },
  priorityText: {
    color: '#7F1D1D',
  },
  examList: {
    gap: Spacing.two,
  },
  examCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  examAccent: {
    width: 8,
    alignSelf: 'stretch',
    borderRadius: 999,
  },
  examContent: {
    flex: 1,
  },
  countdownBadge: {
    alignItems: 'center',
    minWidth: 64,
  },
  countdownNumber: {
    fontSize: 28,
    lineHeight: 32,
  },
  tipCard: {
    borderRadius: 24,
    padding: Spacing.three,
    gap: Spacing.one,
  },
});
