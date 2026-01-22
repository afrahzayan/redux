import { createSlice } from "@reduxjs/toolkit";

const todoslice = createSlice({
  name: "todo",
  initialState: {
    todo: [],
  },
  reducers: {
    addTodo(state, action) {
      state.todo.push({
        id: Date.now(),
        text: action.payload,
      })
    },



    deleteTodo(state, action) {
      state.todo = state.todo.filter(
        (todo) => todo.id !== action.payload
      )
    },



    updateTodo(state, action) {
      const todo = state.todo.find(
        (todo) => todo.id === action.payload.id
      )
      if (todo) {
        todo.text = action.payload.newText;
      }
    },
  },
});

export const { addTodo, deleteTodo, updateTodo } = todoslice.actions
export default todoslice.reducer
