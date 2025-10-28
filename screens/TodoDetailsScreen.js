import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/todosSlice';

export default function TodoDetailsScreen({ route, navigation }) {
  const { todo } = route.params;
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
    navigation.goBack();
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
    navigation.goBack();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.statusBadge}>
          <Text style={[styles.statusText, todo.completed && styles.completedStatus]}>
            {todo.completed ? '✓ Completed' : '○ Active'}
          </Text>
        </View>

        <Text style={styles.title}>{todo.title}</Text>

        {todo.description ? (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Description</Text>
            <Text style={styles.description}>{todo.description}</Text>
          </View>
        ) : null}

        {todo.createdAt && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Created</Text>
            <Text style={styles.dateText}>{formatDate(todo.createdAt)}</Text>
          </View>
        )}

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              todo.completed ? styles.uncompleteButton : styles.completeButton,
            ]}
            onPress={handleToggle}
          >
            <Text style={styles.actionButtonText}>
              {todo.completed ? 'Mark as Active' : 'Mark as Complete'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.deleteActionButton]}
            onPress={handleDelete}
          >
            <Text style={styles.actionButtonText}>Delete Todo</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4a90e2',
  },
  completedStatus: {
    color: '#4caf50',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
  },
  actionsContainer: {
    marginTop: 32,
  },
  actionButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  completeButton: {
    backgroundColor: '#4caf50',
  },
  uncompleteButton: {
    backgroundColor: '#ff9800',
  },
  deleteActionButton: {
    backgroundColor: '#f44336',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
