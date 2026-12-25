import { useRef, useState, type FormEvent, type Ref } from "react";
import "../styles/Todo.css";
import "../styles/TextBubble.css";
import "../styles/CustomCheckmark.css";
import TextBubble from "./TextBubble";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { STORAGE_KEYS } from "../storage";

interface TodoEntry {
  text: string;
  isCompleted?: boolean;
}

interface TodoItemProps {
  todo: TodoEntry;
  onToggle: () => void;
  onRemove: () => void;
}

// checkbox, todo text and delete button
const TodoItem = ({ todo, onToggle, onRemove }: TodoItemProps) => (
  <div className="todo">
    <label className="todo-checkmarkContainer">
      <input type="checkbox" aria-label={`Complete ${todo.text}`} checked={todo.isCompleted ?? false} onChange={onToggle} />
      <span className="todo-checkmark"></span>
    </label>
    <p className={`todo-content ${todo.isCompleted ? "todo-text-completed" : ""}`}>{todo.text}</p>
    <button onClick={onRemove} aria-label={`Delete ${todo.text}`}>
      <i className="fa fa-trash todo-content" aria-hidden="true"></i>
    </button>
  </div>
);

interface TodoFormProps {
  onAdd: (text: string) => void;
  inputRef: Ref<HTMLInputElement>;
}

const TodoForm = ({ onAdd, inputRef }: TodoFormProps) => {
  const [value, setValue] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (value.trim() === "") return;
    onAdd(value.trim());
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="todo-input todo-content"
        value={value}
        placeholder="New Todo"
        onChange={(e) => setValue(e.target.value)}
      />
    </form>
  );
};

const Todo = () => {
  const [todos, setTodos] = useLocalStorage<TodoEntry[]>(STORAGE_KEYS.todos, []);
  // open the list straight away if there are todos left over from last time
  const [showBubble, setShowBubble] = useState(() => todos.length > 0);
  const inputRef = useRef<HTMLInputElement>(null);

  const addTodo = (text: string) => setTodos((current) => [...current, { text }]);

  const toggleTodo = (index: number) =>
    setTodos((current) => current.map((todo, i) => (i === index ? { ...todo, isCompleted: !todo.isCompleted } : todo)));

  const removeTodo = (index: number) => setTodos((current) => current.filter((_, i) => i !== index));

  return (
    <div className="todoContainer">
      <p className="todo-btn" onClick={() => setShowBubble(!showBubble)}>
        <i className="fa fa-list-ul" aria-hidden="true"></i> Todo
      </p>
      <TextBubble className={`speech-bubble bottom-speech-bubble todo-bubble ${showBubble ? "bottom-bubble-show" : ""}`}>
        <div>
          <div className="todo-header">
            <h3 className="todo-content">
              Todo<i className="fa fa-pencil todo-content" aria-hidden="true"></i>
            </h3>
          </div>
          <div className="todo-list">
            {todos.length > 0 ? (
              todos.map((todo, index) => (
                <TodoItem key={index} todo={todo} onToggle={() => toggleTodo(index)} onRemove={() => removeTodo(index)} />
              ))
            ) : (
              <div className="no-todo-container">
                <p className="todo-content">Add a todo to get started</p>
                <button className="no-todo-btn" onClick={() => inputRef.current?.focus()}>
                  New Todo
                </button>
              </div>
            )}
            <TodoForm onAdd={addTodo} inputRef={inputRef} />
          </div>
        </div>
      </TextBubble>
    </div>
  );
};

export default Todo;
