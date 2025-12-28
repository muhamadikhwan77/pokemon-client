import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Login from "./pages/Login";
import Post from "./components/Post";
import Product from "./components/Product";
import ProutectedRoute from "./reoutes/ProutectedRoute";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to={"/"}>Home</Link> | <Link to={"/login"}>Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/:id"
          element={
            <ProutectedRoute>
              <Detail />
            </ProutectedRoute>
          }
        >
          <Route path="post" element={<Post />} />
          <Route path="product" element={<Product />} />
        </Route>
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
