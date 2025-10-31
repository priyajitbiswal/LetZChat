import "./App.css";
import Home from "./pages/home";
import Login from "./pages/Login";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import Register from "./pages/Register";
import Chat from "./pages/Chat";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/chat/:id" element={<Chat />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
