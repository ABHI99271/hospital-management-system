import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return <h1>Patient Portal Home</h1>;
}

function Login() {
  return <h1>Patient Login</h1>;
}

function Dashboard() {
  return <h1>Patient Dashboard</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>{" "}
        <Link to="/login">Login</Link>{" "}
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;