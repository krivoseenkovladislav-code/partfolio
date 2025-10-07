import { useState } from "react";
import "./App.css";

import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ThemeToggle from "./components/ThemeToggle";
import Somecoffee from "./components/Somecoffee";
import Steamm from "./components/Steamm";

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <div className={`app ${theme}`}>
      <span id="hello"></span>
      <Navbar/>
      <ThemeToggle theme={theme} setTheme={setTheme} />
       <h1 className="hello">HELLO!</h1>
       <h1 className="mypartfolio">My Partfolio!</h1>
      <About/>
      <Projects/>
      <Contact/>
      <Steamm/>
      <Somecoffee/>
      <Footer/>
    </div>
  );
}
export default App;

