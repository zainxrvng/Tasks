// App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Student from "./components/Task-1/Student";
import Counter from "./components/Task-2/Counter";
import Signup from "./components/Task-3/Signup";
import ToDoModal from "./components/Task-4/ToDoModal";
import Layout from "./components/Task-5/Layout";
import FakeStoreViewer from "./components/Task-6-7/FakeStoreViewer";
import Joke from "./components/Task-8/Joke";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-black text-red-500 flex gap-4">
        <Link to="/">Student</Link>
        <Link to="/counter">Counter</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/todo">ToDo</Link>
        <Link to="/layout">Layout</Link>
        <Link to="/store">Store</Link>
        <Link to="/joke">Joke</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Student />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/todo" element={<ToDoModal />} />
        <Route
          path="/layout"
          element={
            <Layout>
              <h2 className="text-xl font-bold mb-2">
                Component Composition Demo
              </h2>
              <p className="text-gray-700">
                This content is passed as children to Layout.
              </p>
            </Layout>
          }
        />
        <Route path="/store" element={<FakeStoreViewer />} />
        <Route path="/joke" element={<Joke />} />
      </Routes>
    </BrowserRouter>
  );
}
