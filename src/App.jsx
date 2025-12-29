import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Navbar from "./comp/Navbar";
import ToDoList from "./comp/ToDolist"
import Stocktracker from "./comp/Stocktracker";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<ToDoList />} />
          <Route path="/stocks" element={<Stocktracker />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App;