import { useEffect, useState } from "react";

function Todo() {
  const [text, setText] = useState("");
  const [done, setDone] = useState();
  const [priority, setPriority] = useState("Low")
  const [id, setID] = useState(null);
  const [todolist, setTodolist] = useState(() => {
    const saved = localStorage.getItem("todolist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todolist", JSON.stringify(todolist));
  });

  const SaveTodo = (e) => {
    e.preventDefault();
    if (id !== null) {
      const newArray = todolist.map((item) =>
        item.id === id ? { ...item, text: text , priority : priority } : item,
      );
      setTodolist(newArray);
    } else {
      setTodolist([...todolist, { id: Date.now(), text: text, done: done , date : new Date().toLocaleDateString('en-IN') , priority : priority}]);
    }
    setText("");
    setID(null);
    setPriority("Low")
  };

  const editTodo = (item) => {
    setText(item.text);
    setID(item.id);
  };

  console.log(todolist);

  const delteTodo = (index) => {
    const newArray = todolist.filter((item, toindex) => {
      return index !== toindex;
    });
    setTodolist(newArray);
  };

  const handleCheek = (index) => {
  const newArray = todolist.map((item, i) => {
    if (i === index) {
      return { ...item, done: !item.done };
    }

    return item;
  });

  const sortedTodos = newArray.sort(
    (a, b) => !!a.done - !!b.done
  );

  setTodolist(sortedTodos);
};
  return (
    <>
      <div className="container todo-container">
        <div className="head">
          <h1>TO-DO LIST</h1>
        </div>
        <div className="input">
          <form action="" onSubmit={SaveTodo}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              type="text"
            />
            <select name="priority" id="" value={priority} onChange={(e) => setPriority(e.target.value)} >
                <option value="Low">Low</option>
                <option value="High">High</option>
                <option value="Meduim">Medium</option>
            </select>
            <button type="submit">{id !== null ? "Update" : "Save"}</button>
          </form>
        </div>
      </div>
      <div className="show-data">
        <div className="btn">
          <span>
            <button>Done</button>
          </span>
        </div>
        <ol>
          {todolist.map((item, index) => (
            <div key={item.id}>
              <li key={index}>
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => handleCheek(index)}
                />
                <span
                  key={item.id}
                  style={{ textDecoration: item.done ? "line-through" : "" }}
                >
                  {item.text} ,{item.date} , {item.priority}
                </span>
                <button onClick={() => delteTodo(index)}>Delete</button>
                <button onClick={() => editTodo(item)}>Edit</button>
              </li>
            </div>
          ))}
        </ol>
      </div>
    </>
  );
}

export default Todo;

