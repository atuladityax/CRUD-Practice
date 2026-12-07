import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import Todo from "./Components/Todo";
import StudentManagement from "./Components/StudentManagement";
import "./App.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>React CRUD Practice</h1>
      <p>Select your project</p>

      <div className="buttons">
        <button onClick={() => navigate("/todo")}>
          Todo App
        </button>

        <button onClick={() => navigate("/students")}>
          Student Management
        </button>
      </div>
    </div>
  );
};

const TodoPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <button onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <Todo />
    </div>
  );
};

const StudentPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <button onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <StudentManagement />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todo" element={<TodoPage />} />
        <Route path="/students" element={<StudentPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;