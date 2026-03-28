// import { Routes, Route, Link } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Products from "./pages/Products";
// import Contact from "./pages/Contact";
// import NotFound from "./pages/NotFound";
// import Dashboard from "./pages/Dashboard";
// import ProtectedRoute from "./ProtectedRoute";

// function App() {
//   const isLoggedIn = true; // change to true to test

//   return (
//     <>
//       <nav class="navbar">
//         <div class="colorr">
//           <Link to="/">Home &nbsp;&nbsp;&nbsp;</Link> |
//           <Link to="/products">
//             &nbsp;&nbsp;&nbsp;Products&nbsp;&nbsp;&nbsp;
//           </Link>{" "}
//           |
//           <Link to="/contact">&nbsp;&nbsp;&nbsp;Contact&nbsp;&nbsp;&nbsp;</Link>{" "}
//           |<Link to="/about">&nbsp;&nbsp;&nbsp;About&nbsp;&nbsp;&nbsp;</Link> |
//           <Link to="/dashboard">
//             &nbsp;&nbsp;&nbsp;Dashboard&nbsp;&nbsp;&nbsp;
//           </Link>
//         </div>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/" element={<Products />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/about" element={<About />} />

//         {/* Protected Route */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute isLoggedIn={isLoggedIn}>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;

    setTodos([
      ...todos,
      { id: Date.now(), text: input, completed: false }
    ]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="container">
      <h1 class="text">Todo App</h1>

      <div className="inputBox">
        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "done" : ""}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.text}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
