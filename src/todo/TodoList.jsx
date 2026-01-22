import React from 'react'
import { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { addTodo, deleteTodo,updateTodo } from './Slice'


function TodoList() {
    const dispatch = useDispatch()
    const todos = useSelector((state) => state.todos.todo)

    const [text,setText] = useState("")
    const [editId,setEditId] = useState(null)
    

    const handleAdd =() => {
      if(editId){
        dispatch(updateTodo({
           id: editId, 
           newText: text
          }))

        setEditId(null);

      } else {
        
        dispatch(addTodo(text));
      }
      setText('');
    };

  return (
    <div>
      <h2> todo list</h2>

      <input 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='Enter todo'
      />

      <button onClick={handleAdd}>
        {editId ? "Update" : "Add"}
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}

            <button onClick={() => {
              setText(todo.text);
              setEditId(todo.id);
            }}>
              Edit
            </button>

            <button onClick={() => dispatch(deleteTodo(todo.id))}>
              delete
            </button>
            </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
