import "./App.css";
import VendingMachine from "./VendingMachine";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Soda from "./Soda";
import Chips from "./Chips";
import FreshSardines from "./Sardines";
import NavBar from "./NavBar";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<VendingMachine />} />
          <Route path="/soda" element={<Soda />} />
          <Route path="/chips" element={<Chips />} />
          <Route path="/fresh-sardines" element={<FreshSardines />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
