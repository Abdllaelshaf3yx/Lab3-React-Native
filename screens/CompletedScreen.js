import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo, selectCompletedTodos } from '../redux/todosSlice';

export default function CompletedScreen({ navigation }) {
  const dispatch = useDispatch();
  const completedTodos = useSelector(selectCompletedTodos);

  const renderTodoItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.todoItem, styles.todoItemCompleted]}
      onPress={() => navigation.navigate('TodoDetails', { todo: item })}
    >
      <View style={styles.todoContent}>
        <Text style={[styles.todoTitle, styles.todoTextCompleted]}>
          {item.title}
        </Text>
        {item.description ? (
          <Text
            style={[styles.todoDescription, styles.todoTextCompleted]}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        ) : null}
      </View>
      <View style={styles.todoActions}>
        <TouchableOpacity
          style={styles.uncompleteButton}
          onPress={() => dispatch(toggleTodo(item.id))}
        >
          <Text style={styles.uncompleteButtonText}>↺</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => dispatch(deleteTodo(item.id))}
        >
          <Text style={styles.deleteButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={completedTodos}
        renderItem={renderTodoItem}
        keyExtractor={(item) => item.id}
        style={styles.todoList}
        contentContainerStyle={styles.todoListContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No completed todos yet. Complete some todos from Home!
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  todoList: {
    flex: 1,
  },
  todoListContent: {
    padding: 16,
  },
  todoItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  todoItemCompleted: {
    backgroundColor: '#e8f5e9',
  },
  todoContent: {
    flex: 1,
  },
  todoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  todoDescription: {
    fontSize: 14,
    color: '#666',
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  todoActions: {
    flexDirection: 'row',
    marginLeft: 10,
  },
  uncompleteButton: {
    backgroundColor: '#ff9800',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  uncompleteButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#f44336',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 40,
  },
});
