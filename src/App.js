import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DataView from "./pages/DataView";
import AdminPanel from "./pages/AdminPanel";
import Header from "./components/Header";

function App() {
  return (
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />

          {/* універсальна сторінка */}
          <Route path="/view/:type" element={<DataView />} />

          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Router>
  );
}


export default App;
