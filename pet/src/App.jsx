import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Toys from "./pages/Toys";
import About from "./pages/About";
import ToyDetails from "./pages/ToyDetails";
import Success from "./pages/Success";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/toys" element={<Toys />} />

        <Route path="/about" element={<About />} />

        {/* Dynamic Route */}
        <Route path="/toy/:id" element={<ToyDetails />} />

        <Route path="/success" element={<Success />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
