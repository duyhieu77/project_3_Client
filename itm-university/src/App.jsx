import React from "react";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import About from "./components/About";
import Departments from "./components/Departments";
import Admissions from "./components/Admissions";
import Faculty from "./components/Faculty";
import Facilities from "./components/Facilities";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <NavBar />
      <Home />
      <About />
      <Departments />
      <Admissions />
      <Faculty />
      <Facilities />
      <Footer />
    </div>
  );
};

export default App;
