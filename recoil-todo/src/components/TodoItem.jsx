import { useRecoilState } from "recoil";
import { todoListState } from "../atoms/todoAtoms";

export default function TodoItem({ todo }) {
  const [todos, setTodos] = useRecoilState(todoListState);

  const toggleTodo = () => {
    setTodos((oldTodos) =>
      oldTodos.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const removeTodo = () => {
    setTodos((oldTodos) => oldTodos.filter((t) => t.id !== todo.id));
  };

  return (
    <li>
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
        onClick={toggleTodo}
      >
        {todo.text}
      </span>
      <button onClick={removeTodo}>❌</button>
    </li>
  );
}