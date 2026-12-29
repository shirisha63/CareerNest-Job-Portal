import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import JobDetails from "./pages/JobDetails";
import Applications from "./pages/Applications";
import NotFound from "./pages/NotFound";

export default function App() {
  return <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/job/:id" element={<JobDetails />} />
      <Route path="/applications" element={<Applications />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>;
}