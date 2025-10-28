import { createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'todos';

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: true,
  },
  reducers: {
    setTodos: (state, action) => {
      state.items = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        title: action.payload.title.trim(),
        description: action.payload.description.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.items.unshift(newTodo);
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
  },
});

export const { setTodos, setLoading, addTodo, toggleTodo, deleteTodo } = todosSlice.actions;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectLoading = (state) => state.todos.loading;
export const selectActiveTodos = (state) => state.todos.items.filter(t => !t.completed);
export const selectCompletedTodos = (state) => state.todos.items.filter(t => t.completed);

// Async actions with AsyncStorage
export const loadTodos = () => async (dispatch) => {
  try {
    const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
    if (storedTodos !== null) {
      dispatch(setTodos(JSON.parse(storedTodos)));
    } else {
      dispatch(setLoading(false));
    }
  } catch (error) {
    console.error('Error loading todos:', error);
    dispatch(setLoading(false));
  }
};

export const saveTodos = (todos) => async () => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos:', error);
  }
};

export default todosSlice.reducer;
